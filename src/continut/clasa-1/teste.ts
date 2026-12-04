import type { ItemTest, Test } from "@/domeniu/test";

const PRAGURI = { FB: 90, B: 70, S: 50 };
const i = (subiect: string, puncte = 1, nivel: ItemTest["nivel"] = "start", extra: Partial<ItemTest> = {}): ItemTest => ({ subiect, puncte, nivel, ...extra });

/** Subiectele reprezentative ale fiecărui capitol (diagnostic: Start → Antrenament → Campion). */
export const SUBIECTE_CAPITOL_1: Record<string, { titlu: string; subiecte: [string, string, string] }> = {
  "c1-cap0": { titlu: "Numerele 0–31", subiecte: ["c1.numara", "num.vecini", "num.comparare"] },
  "c1-cap1": { titlu: "Adunarea și scăderea 0–31", subiecte: ["c1.plus10", "c1.plus-peste10", "c1.minus-peste10"] },
  "c1-cap2": { titlu: "Numerele 0–100", subiecte: ["num.descompunere", "num.vecini", "num.comparare"] },
  "c1-cap3": { titlu: "Calcul 0–100 fără trecere", subiecte: ["c1.zeci", "c1.zu-u", "c1.zu-zu"] },
  "c1-cap4": { titlu: "Calcul 0–100 cu trecere", subiecte: ["c1.completare", "c1.trecere-plus", "c1.trecere-minus"] },
  "c1-cap5": { titlu: "Probleme", subiecte: ["pb.una", "pb.af", "pb.una"] },
  "c1-cap6": { titlu: "Orientare și geometrie", subiecte: ["c1.pozitii", "geo.figuri", "geo.corpuri"] },
  "c1-cap7": { titlu: "Măsurări, timp și bani", subiecte: ["mas.lungime", "timp.calendar", "bani.numara"] },
  "c1-cap8": { titlu: "Organizarea datelor", subiecte: ["date.tabel", "date.pictograma", "date.tabel"] },
};

function formativ(capitol: string, nr: number, titlu: string, sectiuni: Test["sectiuni"]): Test {
  return {
    id: `formativ-cap${nr}`,
    clasa: 1,
    tip: "formativ",
    titlu: `Evaluare pe capitol · Cap. ${nr} · ${titlu}`,
    descriere: `Verifică ce ai învățat în capitolul „${titlu}”. Alege nivelul: Start, Antrenament sau Campion.`,
    capitol,
    cuNivel: true,
    sectiuni: sectiuni.map((s) => ({ ...s, itemi: s.itemi.map((x) => ({ ...x, capitol })) })),
    praguri: PRAGURI,
    minute: 30,
  };
}

export const TESTE_CLASA_1: Test[] = [
  {
    id: "initial",
    clasa: 1,
    tip: "initial",
    titlu: "Evaluare inițială · clasa I",
    descriere: "La începutul anului: ce ți-a rămas din clasa pregătitoare? Numerele până la 31, calculul până la 10, formele și pozițiile.",
    cuNivel: false,
    sectiuni: [
      { titlu: "Partea I · Numerele", itemi: [i("c1.numara"), i("c1.numara", 1, "antrenament"), i("num.vecini"), i("num.comparare"), i("c1.ordinal")] },
      { titlu: "Partea a II-a · Calcul până la 10", itemi: [i("c1.plus10"), i("c1.minus10"), i("c1.perechi10"), i("c1.plus10", 1, "antrenament")] },
      { titlu: "Partea a III-a · Forme, poziții, probleme", itemi: [i("geo.figuri"), i("c1.pozitii"), i("pb.una", 2)] },
    ].map((s) => ({ ...s, itemi: s.itemi.map((x) => ({ ...x, capitol: "c1-cap0" })) })),
    praguri: PRAGURI,
    minute: 35,
  },
  {
    id: "diagnostic",
    clasa: 1,
    tip: "diagnostic",
    titlu: "Află-ți nivelul · test de diagnostic",
    descriere: "Nu știi la ce nivel ești? Rezolvă câte 3 întrebări din fiecare capitol, de la ușor la greu. La final afli nivelul tău pe fiecare capitol și ce să exersezi.",
    cuNivel: false,
    sectiuni: Object.entries(SUBIECTE_CAPITOL_1).map(([capitol, c]) => ({
      titlu: c.titlu,
      itemi: [i(c.subiecte[0], 1, "start", { capitol }), i(c.subiecte[1], 1, "antrenament", { capitol }), i(c.subiecte[2], 1, "campion", { capitol })],
    })),
    praguri: PRAGURI,
    minute: 45,
  },
  formativ("c1-cap1", 1, "Adunarea și scăderea 0–31", [
    { titlu: "Partea I · Până la 20", itemi: [i("c1.plus10"), i("c1.minus10"), i("c1.perechi10"), i("c1.plus20"), i("c1.minus20"), i("c1.termen")] },
    { titlu: "Partea a II-a · Trecerea peste 10", itemi: [i("c1.plus-peste10"), i("c1.minus-peste10"), i("c1.calc31", 1, "antrenament"), i("pb.una", 2)] },
  ]),
  formativ("c1-cap2", 2, "Numerele naturale 0–100", [
    { titlu: "Partea I", itemi: [i("num.descompunere"), i("num.litere"), i("fm.degete"), i("num.sir")] },
    { titlu: "Partea a II-a", itemi: [i("num.vecini", 1, "antrenament"), i("num.comparare", 1, "antrenament"), i("num.par-impar", 1, "antrenament"), i("num.ordonare", 1, "antrenament")] },
  ]),
  formativ("c1-cap3", 3, "Adunarea și scăderea 0–100 fără trecere", [
    { titlu: "Partea I · Calcul", itemi: [i("c1.zeci"), i("c1.zu-u"), i("c1.zu-u", 1, "antrenament"), i("c1.zu-zu"), i("c1.zu-zu", 1, "antrenament")] },
    { titlu: "Partea a II-a · Proba și necunoscuta", itemi: [i("c1.ordine", 1, "antrenament"), i("c1.proba"), i("c1.termen", 1, "antrenament"), i("pb.una", 2, "antrenament")] },
  ]),
  formativ("c1-cap4", 4, "Adunarea și scăderea 0–100 cu trecere", [
    { titlu: "Partea I · Calcul", itemi: [i("c1.completare"), i("c1.trecere-plus"), i("c1.trecere-plus", 1, "antrenament"), i("c1.trecere-minus"), i("c1.trecere-minus", 1, "antrenament")] },
    { titlu: "Partea a II-a · Adunări repetate și probleme", itemi: [i("c1.repetat"), i("c1.termen", 1, "campion"), i("pb.una", 2, "antrenament")] },
  ]),
  formativ("c1-cap5", 5, "Probleme", [
    { titlu: "Partea I", itemi: [i("pb.af"), i("pb.una", 2), i("pb.una", 2)] },
    { titlu: "Partea a II-a", itemi: [i("pb.una", 2, "antrenament"), i("pb.af", 1, "antrenament"), i("pb.doua", 3, "antrenament")] },
  ]),
  formativ("c1-cap6", 6, "Orientare și geometrie", [
    { titlu: "Partea I", itemi: [i("c1.pozitii"), i("c1.pozitii", 1, "antrenament"), i("c1.linii")] },
    { titlu: "Partea a II-a", itemi: [i("geo.figuri"), i("geo.figuri", 1, "antrenament"), i("geo.corpuri"), i("geo.numara", 2, "antrenament")] },
  ]),
  formativ("c1-cap7", 7, "Măsurări, timp și bani", [
    { titlu: "Partea I · Lungime, capacitate, masă", itemi: [i("mas.lungime"), i("mas.capacitate"), i("mas.masa")] },
    { titlu: "Partea a II-a · Timp și bani", itemi: [i("timp.calendar"), i("timp.ceas"), i("bani.numara"), i("bani.numara", 2, "antrenament")] },
  ]),
  formativ("c1-cap8", 8, "Organizarea datelor", [
    { titlu: "Partea I", itemi: [i("date.tabel"), i("date.tabel", 1, "antrenament")] },
    { titlu: "Partea a II-a", itemi: [i("date.pictograma"), i("date.pictograma", 2, "antrenament")] },
  ]),
  {
    id: "final",
    clasa: 1,
    tip: "sumativ",
    titlu: "Evaluare finală · clasa I",
    descriere: "Evaluarea de la sfârșitul anului: numerele până la 100, calculul fără și cu trecere peste ordin, probleme, geometrie, măsurări și date. Alege nivelul.",
    cuNivel: true,
    sectiuni: [
      {
        titlu: "Partea I · Numere și calcul",
        itemi: [
          i("num.descompunere", 1, "start", { capitol: "c1-cap2" }), i("num.comparare", 1, "antrenament", { capitol: "c1-cap2" }),
          i("c1.plus-peste10", 1, "start", { capitol: "c1-cap1" }), i("c1.minus-peste10", 1, "start", { capitol: "c1-cap1" }),
          i("c1.zu-zu", 1, "start", { capitol: "c1-cap3" }), i("c1.trecere-plus", 1, "antrenament", { capitol: "c1-cap4" }),
          i("c1.trecere-minus", 1, "antrenament", { capitol: "c1-cap4" }), i("c1.termen", 1, "antrenament", { capitol: "c1-cap3" }),
        ],
      },
      {
        titlu: "Partea a II-a · Geometrie, măsurări, date",
        itemi: [
          i("geo.figuri", 1, "start", { capitol: "c1-cap6" }), i("c1.pozitii", 1, "start", { capitol: "c1-cap6" }),
          i("mas.lungime", 1, "start", { capitol: "c1-cap7" }), i("timp.ceas", 1, "start", { capitol: "c1-cap7" }),
          i("bani.numara", 1, "antrenament", { capitol: "c1-cap7" }), i("date.tabel", 1, "start", { capitol: "c1-cap8" }),
        ],
      },
      {
        titlu: "Partea a III-a · Probleme",
        itemi: [i("pb.una", 2, "start", { capitol: "c1-cap5" }), i("pb.una", 2, "antrenament", { capitol: "c1-cap5" }), i("pb.af", 1, "antrenament", { capitol: "c1-cap5" })],
      },
    ],
    praguri: PRAGURI,
    minute: 45,
  },
];

export function testClasa1(id: string): Test | undefined {
  return TESTE_CLASA_1.find((t) => t.id === id);
}
