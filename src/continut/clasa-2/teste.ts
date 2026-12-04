import type { ItemTest, Test } from "@/domeniu/test";

const PRAGURI = { FB: 90, B: 70, S: 50 };
const i = (subiect: string, puncte = 1, nivel: ItemTest["nivel"] = "start", extra: Partial<ItemTest> = {}): ItemTest => ({ subiect, puncte, nivel, ...extra });

/** Subiectele reprezentative ale fiecărui capitol (folosite la diagnostic și la testul final). */
export const SUBIECTE_CAPITOL: Record<string, { titlu: string; subiecte: [string, string, string] }> = {
  "c2-cap0": { titlu: "Recapitulare clasa I", subiecte: ["num.comparare", "op.adunare", "pb.una"] },
  "c2-cap1": { titlu: "Numerele 0–1000", subiecte: ["num.formare", "num.vecini", "num.comparare"] },
  "c2-cap2": { titlu: "Adunarea și scăderea", subiecte: ["op.adunare", "op.scadere", "op.termen"] },
  "c2-cap3": { titlu: "Înmulțirea și împărțirea", subiecte: ["op.tabla", "op.impartire", "op.grupe"] },
  "c2-cap4": { titlu: "Fracții", subiecte: ["fr.parte", "fr.din-obiecte", "fr.parte"] },
  "c2-cap5": { titlu: "Geometrie", subiecte: ["geo.figuri", "geo.corpuri", "geo.linii"] },
  "c2-cap6": { titlu: "Unități de măsură", subiecte: ["mas.lungime", "bani.rest", "timp.ceas"] },
  "c2-cap7": { titlu: "Date și probleme", subiecte: ["pb.una", "pb.doua", "date.tabel"] },
};

function formativ(capitol: string, nr: number, titlu: string, sectiuni: Test["sectiuni"]): Test {
  return {
    id: `formativ-cap${nr}`,
    clasa: 2,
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

export const TESTE_CLASA_2: Test[] = [
  {
    id: "initial",
    clasa: 2,
    tip: "initial",
    titlu: "Evaluare inițială · clasa a II-a",
    descriere: "La începutul anului: ce ți-a rămas din clasa I? Numerele până la 100, calculul până la 100, problemele, măsurările.",
    cuNivel: false,
    sectiuni: [
      {
        titlu: "Partea I · Numerele până la 100",
        itemi: [i("num.formare", 1, "antrenament", { clasa: 1 }), i("num.vecini", 1, "antrenament", { clasa: 1 }), i("num.comparare", 1, "antrenament", { clasa: 1 }), i("num.ordonare", 1, "antrenament", { clasa: 1 })],
      },
      {
        titlu: "Partea a II-a · Calcul",
        itemi: [i("op.cadru10", 1, "antrenament", { clasa: 1 }), i("op.cadru10", 1, "antrenament", { clasa: 1 }), i("op.adunare", 1, "antrenament", { clasa: 1 }), i("op.scadere", 1, "antrenament", { clasa: 1 }), i("op.termen", 1, "start", { clasa: 1 })],
      },
      {
        titlu: "Partea a III-a · Probleme și măsurări",
        itemi: [i("pb.una", 2, "start", { clasa: 1 }), i("geo.figuri", 1, "start", { clasa: 1 }), i("timp.ceas", 1, "start", { clasa: 1 }), i("bani.numara", 1, "start", { clasa: 1 })],
      },
    ].map((s) => ({ ...s, itemi: s.itemi.map((x) => ({ ...x, capitol: "c2-cap0" })) })),
    praguri: PRAGURI,
    minute: 40,
  },
  {
    id: "diagnostic",
    clasa: 2,
    tip: "diagnostic",
    titlu: "Află-ți nivelul · test de diagnostic",
    descriere: "Nu știi la ce nivel ești? Rezolvă câte 3 întrebări din fiecare capitol, de la ușor la greu. La final afli nivelul tău pe fiecare capitol și ce să exersezi.",
    cuNivel: false,
    sectiuni: Object.entries(SUBIECTE_CAPITOL).map(([capitol, c]) => ({
      titlu: c.titlu,
      itemi: [
        i(c.subiecte[0], 1, "start", { capitol }),
        i(c.subiecte[1], 1, "antrenament", { capitol }),
        i(c.subiecte[2], 1, "campion", { capitol }),
      ],
    })),
    praguri: PRAGURI,
    minute: 45,
  },
  formativ("c2-cap1", 1, "Numerele de la 0 la 1000", [
    { titlu: "Partea I", itemi: [i("num.formare"), i("num.litere"), i("num.descompunere"), i("num.vecini")] },
    { titlu: "Partea a II-a", itemi: [i("num.comparare"), i("num.ordonare"), i("num.par-impar"), i("num.sir", 1, "antrenament"), i("num.extreme", 2, "antrenament")] },
  ]),
  formativ("c2-cap2", 2, "Adunarea și scăderea 0–1000", [
    { titlu: "Partea I · Calcul", itemi: [i("op.adunare"), i("op.adunare", 1, "antrenament"), i("op.scadere"), i("op.scadere", 1, "antrenament"), i("op.termen"), i("op.termen", 1, "antrenament")] },
    { titlu: "Partea a II-a · Probleme", itemi: [i("pb.una", 2), i("pb.doua", 2, "antrenament"), i("pb.af")] },
  ]),
  formativ("c2-cap3", 3, "Înmulțirea și împărțirea 0–100", [
    { titlu: "Partea I · Calcul", itemi: [i("op.grupe"), i("op.tabla"), i("op.tabla", 1, "antrenament"), i("op.comutativ"), i("op.impartire"), i("op.impartire", 1, "antrenament"), i("op.ordine", 1, "antrenament")] },
    { titlu: "Partea a II-a · Jumătate, sfert, probleme", itemi: [i("fr.din-obiecte"), i("pb.una", 2, "antrenament")] },
  ]),
  formativ("c2-cap4", 4, "Fracții", [
    { titlu: "Partea I", itemi: [i("fr.parte"), i("fr.parte"), i("fr.parte", 1, "antrenament")] },
    { titlu: "Partea a II-a", itemi: [i("fr.din-obiecte"), i("fr.din-obiecte", 1, "antrenament"), i("fr.din-obiecte", 2, "campion")] },
  ]),
  formativ("c2-cap5", 5, "Elemente intuitive de geometrie", [
    { titlu: "Partea I", itemi: [i("geo.linii"), i("geo.figuri"), i("geo.figuri", 1, "antrenament"), i("geo.corpuri")] },
    { titlu: "Partea a II-a", itemi: [i("geo.numara"), i("geo.simetrie"), i("geo.perimetru", 2, "antrenament")] },
  ]),
  formativ("c2-cap6", 6, "Unități de măsură", [
    { titlu: "Partea I · Lungime, masă, capacitate", itemi: [i("mas.lungime"), i("mas.transformari"), i("mas.masa"), i("mas.capacitate")] },
    { titlu: "Partea a II-a · Timp și bani", itemi: [i("timp.ceas"), i("timp.durata"), i("timp.calendar"), i("bani.numara"), i("bani.rest", 2, "antrenament")] },
  ]),
  formativ("c2-cap7", 7, "Organizarea datelor și rezolvarea de probleme", [
    { titlu: "Partea I · Date", itemi: [i("date.tabel"), i("date.pictograma"), i("date.grafic", 1, "antrenament")] },
    { titlu: "Partea a II-a · Probleme", itemi: [i("pb.una", 2), i("pb.doua", 2), i("pb.af"), i("pb.logica", 2, "antrenament")] },
  ]),
  {
    id: "final",
    clasa: 2,
    tip: "sumativ",
    titlu: "Evaluare finală · clasa a II-a",
    descriere: "Evaluarea de la sfârșitul anului: câte două întrebări din fiecare capitol și o problemă de sinteză. Alege nivelul.",
    cuNivel: true,
    sectiuni: [
      {
        titlu: "Partea I · Numere și calcul",
        itemi: [
          i("num.formare", 1, "start", { capitol: "c2-cap1" }), i("num.comparare", 1, "antrenament", { capitol: "c2-cap1" }),
          i("op.adunare", 1, "start", { capitol: "c2-cap2" }), i("op.scadere", 1, "antrenament", { capitol: "c2-cap2" }),
          i("op.tabla", 1, "start", { capitol: "c2-cap3" }), i("op.impartire", 1, "antrenament", { capitol: "c2-cap3" }),
        ],
      },
      {
        titlu: "Partea a II-a · Fracții, geometrie, măsurări",
        itemi: [
          i("fr.parte", 1, "start", { capitol: "c2-cap4" }), i("fr.din-obiecte", 1, "antrenament", { capitol: "c2-cap4" }),
          i("geo.figuri", 1, "start", { capitol: "c2-cap5" }), i("geo.corpuri", 1, "start", { capitol: "c2-cap5" }),
          i("mas.lungime", 1, "start", { capitol: "c2-cap6" }), i("bani.rest", 1, "antrenament", { capitol: "c2-cap6" }),
        ],
      },
      {
        titlu: "Partea a III-a · Probleme",
        itemi: [i("date.tabel", 1, "start", { capitol: "c2-cap7" }), i("pb.una", 2, "antrenament", { capitol: "c2-cap7" }), i("pb.doua", 3, "antrenament", { capitol: "c2-cap7" })],
      },
    ],
    praguri: PRAGURI,
    minute: 50,
  },
];

export function testClasa2(id: string): Test | undefined {
  return TESTE_CLASA_2.find((t) => t.id === id);
}
