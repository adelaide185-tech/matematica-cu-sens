import { describe, expect, it } from "vitest";
import { clasificaEroare, citesteFapt, diagnosticheaza } from "./diagnoza";
import { actualizeazaStapanire, intervalZile, nivelDinScor, recomanda } from "./memorie";
import { analizeaza, type Eveniment } from "./interventii";

describe("diagnoza greșelilor", () => {
  const f = (s: string) => citesteFapt(s)!;
  it("citește faptele", () => {
    expect(citesteFapt("47+38")).toMatchObject({ a: 47, op: "+", b: 38, rezultat: 85 });
    expect(citesteFapt("7x8")?.rezultat).toBe(56);
    expect(citesteFapt("56:8")?.rezultat).toBe(7);
    expect(citesteFapt("text")).toBeNull();
  });
  it("adunare fără transport", () => {
    expect(clasificaEroare(f("47+38"), 75)).toBe("fara-transport");
    expect(clasificaEroare(f("47+38"), 715)).toBe("fara-transport");
    expect(clasificaEroare(f("47+38"), 9)).toBe("operatie-gresita");
  });
  it("scădere fără împrumut", () => {
    expect(clasificaEroare(f("62-27"), 45)).toBe("fara-imprumut");
    expect(clasificaEroare(f("62-27"), 89)).toBe("operatie-gresita");
  });
  it("tabla înmulțirii, ordin inversat, aproape", () => {
    expect(clasificaEroare(f("7x8"), 54)).toBe("fapt-tabla");
    expect(clasificaEroare(f("7x8"), 57)).toBe("aproape");
    expect(clasificaEroare(f("7x8"), 15)).toBe("operatie-gresita");
    expect(clasificaEroare(f("30+44"), 47)).toBe("ordin-inversat");
  });
  it("pașii conțin rezultatul corect", () => {
    for (const s of ["47+38", "62-27", "7x8", "9x6", "56:8", "8+7", "13-6", "4x6"]) {
      const d = diagnosticheaza(s, 0)!;
      expect(d.pasi.join(" ")).toContain(String(citesteFapt(s)!.rezultat));
    }
  });
});

describe("AI Memory Engine", () => {
  const acum = new Date("2026-11-29T10:00:00Z");
  it("scorul crește cu răspunsuri din prima și scade cu ajutor", () => {
    const sus = actualizeazaStapanire(null, Array(10).fill({ corect: true, incercari: 1, cuAjutor: false }), acum);
    const jos = actualizeazaStapanire(null, Array(10).fill({ corect: false, incercari: 4, cuAjutor: true }), acum);
    expect(sus.scor).toBeGreaterThan(85);
    expect(jos.scor).toBeLessThan(30);
    expect(nivelDinScor(sus.scor)).toBe("campion");
    expect(nivelDinScor(jos.scor)).toBe("start");
    expect(sus.repetaLa.getTime()).toBeGreaterThan(jos.repetaLa.getTime());
  });
  it("intervalele cresc cu scorul", () => {
    expect([20, 50, 70, 85, 95].map(intervalZile)).toEqual([1, 2, 4, 7, 14]);
  });
  it("recomandă întâi noțiunile slabe și scadente; adaptează nivelul", () => {
    const ieri = new Date(acum.getTime() - 86400000);
    const peste10 = new Date(acum.getTime() + 10 * 86400000);
    const r = recomanda(
      [
        { competenta: "op.tabla", scor: 35, incercari: 20, repetaLa: ieri },
        { competenta: "op.termen", scor: 92, incercari: 30, repetaLa: peste10 },
        { competenta: "fr.parte", scor: 70, incercari: 10, repetaLa: ieri },
      ],
      acum, 3, { "op.tabla": 6 },
    );
    expect(r[0].subiect).toBe("op.tabla");
    expect(r[0].nivel).toBe("start");
    expect(r.map((x) => x.subiect)).not.toContain("op.termen");
  });
  it("completează cu noțiuni noi ale clasei", () => {
    const r = recomanda([], acum, 3, {}, ["a", "b", "c", "d"]);
    expect(r.map((x) => x.subiect)).toEqual(["a", "b", "c"]);
  });
});

describe("raportul de greșeli", () => {
  const e = (elevId: string, subiect: string, corect: boolean, eroare: string | null = null, fapt: string | null = null, dat: string | null = null): Eveniment =>
    ({ elevId, subiect, corect, incercari: corect ? 1 : 2, cuAjutor: false, eroare, fapt, raspunsDat: dat, la: new Date() });
  it("grupează greșelile și propune intervenții", () => {
    const ev = [
      ...Array(4).fill(0).map(() => e("ana", "op.tabla", false, "fapt-tabla", "7x8", "54")),
      e("ana", "op.tabla", true),
      e("ion", "op.tabla", false, "fapt-tabla", "6x7", "48"),
      e("ion", "op.tabla", false, "fapt-tabla", "6x7", "48"),
      e("ion", "op.tabla", true),
      e("ion", "op.termen", false, "fara-transport", "47+38", "75"),
      e("ana", "op.termen", true),
    ];
    const r = analizeaza(ev);
    expect(r.greseli[0].eroare).toBe("fapt-tabla");
    expect(r.greseli[0].elevi.sort()).toEqual(["ana", "ion"]);
    expect(r.greseli[0].exemple[0]).toContain("→");
    expect(r.recomandari[0].atelier?.href).toBeTruthy();
    expect(r.sprijin.map((s) => s.elevId)).toContain("ana");
  });
});
