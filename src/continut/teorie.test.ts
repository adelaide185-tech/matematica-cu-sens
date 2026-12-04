import { describe, expect, test } from "vitest";
import { CURRICULUM_CLASA_1, lectiiClasa1, lectiiClasa2 } from "@/continut";
import { TEORIE_CLASA_1 } from "@/continut/clasa-1/teorie";
import { FORMULE_CLASA_1 } from "@/continut/clasa-1/formule";
import { TESTE_CLASA_1 } from "@/continut/clasa-1/teste";
import { TEORIE_CLASA_2 } from "@/continut/clasa-2/teorie";
import { FORMULE_CLASA_2 } from "@/continut/clasa-2/formule";
import { TESTE_CLASA_2 } from "@/continut/clasa-2/teste";
import { subiect } from "@/antrenament/registru";
import { exercitiiLectie, exersamImplicit, genereazaTest } from "@/servicii/generare";

/** Evaluează o expresie cu + − × : și paranteze (ordinea operațiilor ca la școală). */
function evalueaza(expr: string): number {
  const t = expr.replace(/−/g, "-").replace(/×/g, "*").replace(/:/g, "/").match(/\d+|[-+*/()]/g) ?? [];
  let i = 0;
  const factor = (): number => {
    const x = t[i++];
    if (x === "(") {
      const v = suma();
      i++;
      return v;
    }
    return Number(x);
  };
  const produs = (): number => {
    let v = factor();
    while (t[i] === "*" || t[i] === "/") v = t[i++] === "*" ? v * factor() : v / factor();
    return v;
  };
  const suma = (): number => {
    let v = produs();
    while (t[i] === "+" || t[i] === "-") v = t[i++] === "+" ? v + produs() : v - produs();
    return v;
  };
  return suma();
}

const NR = String.raw`(?:\(\s*)*\d+(?:\s*\))*`;
// împărțirea se scrie cu spații („12 : 3”); „8:30” (ora) sau „2: …” nu sunt împărțiri
const OP = String.raw`(?:\s*[+\-−×]\s*|\s+:\s+)`;
const EXPR = String.raw`${NR}(?:${OP}${NR})*`;
const LANT = new RegExp(String.raw`(?<![\d/.,:])${EXPR}(?:\s*=\s*${EXPR})+(?![\d/])`, "g");

/** Toate lanțurile „a op b = c (= d …)” din texte: fiecare membru trebuie să aibă aceeași valoare. */
function verificaCalcule(text: string, unde: string) {
  for (const m of text.matchAll(LANT)) {
    const membri = m[0].split("=").map((x) => x.trim());
    // „16 = 16 : 2 = 8” vine din „½ din 16 = …”: primul membru fără operație e doar o etichetă
    if (!/[+\-−×:]/.test(membri[0])) membri.shift();
    if (membri.length < 2) continue;
    const valori = membri.map(evalueaza);
    expect(new Set(valori).size, `${unde}: „${m[0]}”`).toBe(1);
  }
}

function toateTextele(o: unknown): string[] {
  if (typeof o === "string") return [o];
  if (Array.isArray(o)) return o.flatMap(toateTextele);
  // „m” = desen; „greseala” descrie intenționat un calcul greșit (secțiunea Greșeli frecvente)
  if (o && typeof o === "object") return Object.entries(o).filter(([k]) => k !== "m" && k !== "greseala").flatMap(([, v]) => toateTextele(v));
  return [];
}

describe("teoria clasei a II-a", () => {
  const lectii = lectiiClasa2();

  test("fiecare lecție din curriculum are teorie (și invers)", () => {
    const cuTeorie = new Set(TEORIE_CLASA_2.map((t) => t.lectie));
    for (const l of lectii) expect(cuTeorie.has(l.id), `${l.id} ${l.titlu}`).toBe(true);
    expect(TEORIE_CLASA_2.length).toBe(lectii.length);
  });

  test("fiecare lecție are toate secțiunile", () => {
    for (const t of TEORIE_CLASA_2) {
      expect(t.obiective.length, t.lectie).toBeGreaterThan(0);
      expect(t.sectiuni.length, t.lectie).toBeGreaterThan(0);
      expect(t.exemple.length, t.lectie).toBeGreaterThan(0);
      expect(t.deRetinut.length, t.lectie).toBeGreaterThan(0);
      expect(t.greseli.length, t.lectie).toBeGreaterThan(0);
      expect(t.jocAcasa.length, t.lectie).toBeGreaterThan(0);
      expect(t.profesori.cumPredam.length, t.lectie).toBeGreaterThan(0);
      for (const r of t.recapituleaza ?? []) expect(lectii.some((l) => l.id === r), `${t.lectie} → ${r}`).toBe(true);
    }
  });

  test("toate calculele scrise în lecții și formule sunt corecte", () => {
    for (const t of TEORIE_CLASA_2) for (const s of toateTextele(t)) verificaCalcule(s, t.lectie);
    for (const g of FORMULE_CLASA_2) for (const s of toateTextele(g)) verificaCalcule(s, g.titlu);
  });

  test("verificatorul de calcule prinde greșelile", () => {
    expect(() => verificaCalcule("Avem 368 + 457 = 815.", "probă")).toThrow();
    expect(() => verificaCalcule("6 × 7 = 5 × 7 + 1 × 7 = 35 + 7 = 42", "probă")).not.toThrow();
    expect(() => verificaCalcule("½ din 16 = 16 : 2 = 8; 2/4 = ½", "probă")).not.toThrow();
  });

  test("„Să exersăm” are exerciții la fiecare lecție", () => {
    for (const l of lectii) {
      const ex = exercitiiLectie(l.id, exersamImplicit(l.subiecte));
      expect(ex.length, l.id).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("testele clasei a II-a", () => {
  test("subiectele există și sunt active la clasa testului", () => {
    for (const t of TESTE_CLASA_2)
      for (const s of t.sectiuni)
        for (const it of s.itemi) expect(subiect(it.subiect)?.clase, `${t.id}: ${it.subiect}`).toContain(it.clasa ?? t.clasa);
  });

  test("toate variantele și nivelurile se generează, fără întrebări repetate", () => {
    for (const t of TESTE_CLASA_2) {
      for (const v of [1, 2, 3]) {
        for (const baza of t.cuNivel ? [0, 1, 2] : [null]) {
          const itemi = genereazaTest(t, v, baza);
          expect(itemi.length).toBe(t.sectiuni.reduce((a, s) => a + s.itemi.length, 0));
          expect(new Set(itemi.map((x) => x.ex.cheie)).size, `${t.id} v${v} n${baza}`).toBe(itemi.length);
        }
      }
    }
  });

  test("aceeași variantă dă aceleași întrebări (pentru toată clasa)", () => {
    const t = TESTE_CLASA_2[0];
    expect(genereazaTest(t, 2, null).map((x) => x.ex.enunt)).toEqual(genereazaTest(t, 2, null).map((x) => x.ex.enunt));
  });

  test("diagnosticul are câte 3 întrebări (Start, Antrenament, Campion) pe fiecare capitol", () => {
    const d = TESTE_CLASA_2.find((t) => t.id === "diagnostic")!;
    expect(d.sectiuni.length).toBe(8);
    for (const s of d.sectiuni) expect(s.itemi.map((x) => x.nivel)).toEqual(["start", "antrenament", "campion"]);
  });
});

describe("clasa I: teorie, formule, teste", () => {
  const lectii = lectiiClasa1();

  test("fiecare lecție din curriculum are teorie (și invers)", () => {
    const cuTeorie = new Set(TEORIE_CLASA_1.map((t) => t.lectie));
    for (const l of lectii) expect(cuTeorie.has(l.id), `${l.id} ${l.titlu}`).toBe(true);
    expect(TEORIE_CLASA_1.length).toBe(lectii.length);
  });

  test("fiecare lecție are toate secțiunile, inclusiv „cum predăm”", () => {
    for (const t of TEORIE_CLASA_1) {
      for (const k of ["obiective", "sectiuni", "exemple", "deRetinut", "greseli", "jocAcasa"] as const) expect(t[k].length, `${t.lectie} ${k}`).toBeGreaterThan(0);
      for (const k of ["cumPredam", "intrebari", "verificare", "diferentiere", "materiale"] as const) expect(t.profesori[k].length, `${t.lectie} ${k}`).toBeGreaterThan(0);
      for (const r of t.recapituleaza ?? []) expect(lectii.some((l) => l.id === r), `${t.lectie} → ${r}`).toBe(true);
    }
  });

  test("toate calculele scrise în lecții și formule sunt corecte", () => {
    for (const t of TEORIE_CLASA_1) for (const s of toateTextele(t)) verificaCalcule(s, t.lectie);
    for (const g of FORMULE_CLASA_1) for (const s of toateTextele(g)) verificaCalcule(s, g.titlu);
  });

  test("formulele acoperă fiecare capitol", () => {
    expect(FORMULE_CLASA_1.map((g) => g.capitol)).toEqual(CURRICULUM_CLASA_1.capitole.map((c) => c.id));
  });

  test("„Să exersăm” are exerciții la fiecare lecție (clasa I)", () => {
    for (const l of lectii) {
      const ex = exercitiiLectie(l.id, exersamImplicit(l.subiecte), 1);
      expect(ex.length, l.id).toBeGreaterThanOrEqual(2);
    }
  });

  test("testele: subiecte active la clasa I, toate variantele, fără repetări", () => {
    for (const t of TESTE_CLASA_1) {
      for (const s of t.sectiuni) for (const it of s.itemi) expect(subiect(it.subiect)?.clase, `${t.id}: ${it.subiect}`).toContain(1);
      for (const v of [1, 2, 3])
        for (const baza of t.cuNivel ? [0, 1, 2] : [null]) {
          const itemi = genereazaTest(t, v, baza);
          expect(new Set(itemi.map((x) => x.ex.cheie)).size, `${t.id} v${v} n${baza}`).toBe(itemi.length);
        }
    }
    const capitole = CURRICULUM_CLASA_1.capitole.filter((c) => c.numar > 0).map((c) => `formativ-cap${c.numar}`);
    for (const id of capitole) expect(TESTE_CLASA_1.some((t) => t.id === id), id).toBe(true);
  });

  test("diagnosticul: 3 întrebări (Start, Antrenament, Campion) pe fiecare capitol", () => {
    const d = TESTE_CLASA_1.find((t) => t.id === "diagnostic")!;
    expect(d.sectiuni.length).toBe(CURRICULUM_CLASA_1.capitole.length);
    for (const s of d.sectiuni) expect(s.itemi.map((x) => x.nivel)).toEqual(["start", "antrenament", "campion"]);
  });
});
