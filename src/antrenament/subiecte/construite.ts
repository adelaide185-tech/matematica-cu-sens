/**
 * Noțiuni în care copilul CONSTRUIEȘTE răspunsul vizual (nu alege dintr-o listă):
 *  - pb.bare-desen: desenează modelul în bare al problemei, apoi calculează „?”;
 *  - op.axa: adunări/scăderi (și înmulțiri ca salturi egale) făcute cu salturi pe axa numerelor;
 *  - op.blocuri: adunări cu trecere peste ordin și scăderi cu împrumut, pe planșa cu blocuri U/Z/S.
 * Generatoarele sunt folosite și în Atelier (src/app/elev/(meniu)/atelier).
 */
import type { Clasa } from "@/motor/tipuri";
import type { Rng } from "@/motor/rng";
import type { NivelJoc, RandBaraDesen, Subiect } from "../tipuri";
import { cuSubstantiv } from "@/motor/limba";
import { dif } from "./comun";

const OBIECTE = [
  { sg: "timbru", pl: "timbre", cate: "Câte" },
  { sg: "creion", pl: "creioane", cate: "Câte" },
  { sg: "bilă", pl: "bile", cate: "Câte" },
  { sg: "carte", pl: "cărți", cate: "Câte" },
  { sg: "abțibild", pl: "abțibilduri", cate: "Câte" },
  { sg: "nucă", pl: "nuci", cate: "Câte" },
  { sg: "pește", pl: "pești", cate: "Câți" },
] as const;
const NUME = ["Ana", "Mihai", "Ioana", "Radu", "Maria", "Andrei", "Elena", "Tudor", "Sofia", "Luca", "Daria", "Matei"];
const GALBEN = "#f9c50f", VERDE = "#7fc6a4", PORTO = "#f4a6a0", ALBASTRU = "#8fb3ef";

export interface ProblemaBare {
  cheie: string;
  enunt: string;
  randuri: RandBaraDesen[];
  r: number;
  fapt: string;
  pasi: string[];
}

function interval(clasa: Clasa, nivel: NivelJoc): [number, number] {
  if (clasa === 1) return nivel === "usor" ? [2, 10] : [3, 20];
  if (clasa === 2) return nivel === "usor" ? [10, 50] : [10, 100];
  return nivel === "usor" ? [20, 100] : [50, 500];
}

/** O problemă cu model în bare, de desenat. Tipurile: parte-întreg, rest, comparație (mai mult / mai puțin), de n ori. */
export function problemaBare(rng: Rng, clasa: Clasa, nivel: NivelJoc): ProblemaBare {
  const [lo, hi] = interval(clasa, nivel);
  const o = rng.pick(OBIECTE);
  const [A, B] = rng.shuffle(NUME);
  const s = (n: number) => cuSubstantiv(n, o.sg, o.pl);
  const tipuri = clasa === 1 ? ["+", "-", "cmp+"] : nivel === "usor" ? ["+", "-", "cmp+", "cmp-"] : ["+", "-", "cmp+", "cmp-", "ori"];
  const tip = rng.pick(tipuri);
  switch (tip) {
    case "+": {
      const a = rng.int(lo, hi), b = rng.int(lo, hi);
      return {
        cheie: `bd+:${a}:${b}`, r: a + b, fapt: `${a}+${b}`,
        enunt: `${A} are ${s(a)} și mai primește ${s(b)}. ${o.cate} ${o.pl} are acum?`,
        randuri: [{ eticheta: A, parti: [{ valoare: a, eticheta: "avea" }, { valoare: b, culoare: GALBEN, eticheta: "primește" }], total: { valoare: a + b, ascuns: true } }],
        pasi: ["Desenăm cele două părți una lângă alta; întregul (?) se află prin adunare.", `${a} + ${b} = ${a + b}`],
      };
    }
    case "-": {
      const x = rng.int(lo + 2, hi + lo), b = rng.int(1, x - 1);
      return {
        cheie: `bd-:${x}:${b}`, r: x - b, fapt: `${x}-${b}`,
        enunt: `${A} avea ${s(x)}. I-a dat lui ${B} ${s(b)}. ${o.cate} ${o.pl} i-au rămas?`,
        randuri: [{ eticheta: A, parti: [{ valoare: b, culoare: PORTO, eticheta: "a dat" }, { valoare: x - b, ascuns: true, eticheta: "rămân" }], total: { valoare: x } }],
        pasi: [`Bara întreagă este ${x}. Desenăm partea dată (${b}); ce rămâne e „?” → scădere.`, `${x} − ${b} = ${x - b}`],
      };
    }
    case "cmp+": {
      const a = rng.int(lo, hi), d = rng.int(1, Math.max(2, Math.floor(hi / 2)));
      return {
        cheie: `bdc+:${a}:${d}`, r: a + d, fapt: `${a}+${d}`,
        enunt: `${A} are ${s(a)}. ${B} are cu ${d} mai multe. ${o.cate} ${o.pl} are ${B}?`,
        randuri: [
          { eticheta: A, parti: [{ valoare: a }] },
          { eticheta: B, parti: [{ valoare: a, culoare: ALBASTRU }, { valoare: d, culoare: VERDE, eticheta: "mai mult" }], total: { valoare: a + d, ascuns: true } },
        ],
        pasi: [`Bara lui ${B} e cât a lui ${A}, plus încă ${d}.`, `${a} + ${d} = ${a + d}`],
      };
    }
    case "cmp-": {
      const a = rng.int(lo + 2, hi + lo), d = rng.int(1, a - 1);
      return {
        cheie: `bdc-:${a}:${d}`, r: a - d, fapt: `${a}-${d}`,
        enunt: `${A} are ${s(a)}. ${B} are cu ${d} mai puține. ${o.cate} ${o.pl} are ${B}?`,
        randuri: [
          { eticheta: A, parti: [{ valoare: a - d, ascuns: true }, { valoare: d, culoare: PORTO, eticheta: "în plus" }], total: { valoare: a } },
          { eticheta: B, parti: [{ valoare: a - d, ascuns: true }] },
        ],
        pasi: [`Bara lui ${A} (${a}) are în plus ${d} față de a lui ${B}. Desenăm partea „în plus”; ce rămâne e cât are ${B}.`, `${a} − ${d} = ${a - d}`],
      };
    }
    default: {
      const k = rng.int(2, clasa === 2 ? 10 : 25), n = rng.int(2, clasa === 2 ? 5 : 6);
      return {
        cheie: `bdx:${k}:${n}`, r: n * k, fapt: `${n}x${k}`,
        enunt: `${A} are ${s(k)}. ${B} are de ${n} ori mai multe. ${o.cate} ${o.pl} are ${B}?`,
        randuri: [
          { eticheta: A, parti: [{ valoare: k }] },
          { eticheta: B, parti: Array.from({ length: n }, () => ({ valoare: k, culoare: ALBASTRU })), total: { valoare: n * k, ascuns: true } },
        ],
        pasi: [`Bara lui ${B} are ${n} bucăți la fel de lungi ca a lui ${A}.`, `${n} × ${k} = ${n * k}`],
      };
    }
  }
}

export const barePeDesen: Subiect = {
  id: "pb.bare-desen",
  titlu: "Probleme: desenez modelul în bare",
  descriere: "Trag segmentele la lungimea potrivită, apoi calculez „?”",
  domeniu: "probleme",
  clase: [1, 2, 3, 4],
  icon: "📏",
  exercitiu(rng, nivel, clasa) {
    const p = problemaBare(rng, clasa, nivel);
    return {
      cheie: p.cheie, fapt: p.fapt, enunt: p.enunt,
      mecanica: { tip: "baraDesen", randuri: p.randuri },
      raspuns: { tip: "construit", valoare: p.r },
      indicii: ["Desenează întâi ce știi: trage fiecare segment până devine verde.", p.pasi[0], `${p.pasi[1]}.`],
      dificultate: dif(nivel, clasa),
    };
  },
};

export interface ExAxa { a: number; b: number; op: "+" | "−" | "×"; r: number; start: number; salturi: number[]; de: number; pana: number }

/** Exercițiu pe axă: a ± b cu salturi de 10 și de 1 (sau 100/10/1), ori n × k ca salturi egale de la 0. */
export function exercitiuAxa(rng: Rng, clasa: Clasa, nivel: NivelJoc): ExAxa {
  if (clasa >= 2 && nivel !== "usor" && rng.bool(0.3)) {
    const k = rng.int(2, clasa === 2 ? 5 : 9), n = rng.int(2, clasa === 2 ? 6 : 9);
    return { a: n, b: k, op: "×", r: n * k, start: 0, salturi: [k, -k], de: 0, pana: Math.ceil((n * k + 1) / 10) * 10 };
  }
  const mare = clasa >= 3 && nivel !== "usor";
  const max = clasa === 1 ? (nivel === "usor" ? 20 : 100) : mare ? 1000 : 100;
  const plus = rng.bool();
  let a: number, b: number;
  if (max === 20) { a = rng.int(2, 15); b = plus ? rng.int(2, 20 - a) : rng.int(1, a - 1); }
  else if (mare) { a = rng.int(120, 880); b = plus ? rng.int(23, Math.min(299, 999 - a)) : rng.int(23, Math.min(299, a - 10)); }
  else { a = rng.int(12, 85); b = plus ? rng.int(11, Math.max(11, 99 - a)) : rng.int(11, a - 2); }
  const r = plus ? a + b : a - b;
  const salturi = max === 20 ? [1, -1] : mare ? [100, 10, 1, -100, -10, -1] : [10, 1, -10, -1];
  const rot = mare ? 100 : 10;
  const de = Math.max(0, Math.floor(Math.min(a, r) / rot) * rot);
  const pana = Math.max(de + (max === 20 ? 20 : rot * 2), Math.ceil((Math.max(a, r) + 1) / rot) * rot);
  return { a, b, op: plus ? "+" : "−", r, start: a, salturi, de: max === 20 ? 0 : de, pana: max === 20 ? 20 : pana };
}

export const axaSalturi: Subiect = {
  id: "op.axa",
  titlu: "Calcul cu salturi pe axa numerelor",
  descriere: "Pornesc de la primul număr și sar din 10 în 10 și din 1 în 1",
  domeniu: "operatii",
  clase: [1, 2, 3],
  icon: "🐸",
  exercitiu(rng, nivel, clasa) {
    const e = exercitiuAxa(rng, clasa, nivel);
    const fapt = e.op === "×" ? `${e.a}x${e.b}` : `${e.a}${e.op === "+" ? "+" : "-"}${e.b}`;
    const zeci = Math.floor(e.b / 10), unitati = e.b % 10;
    return {
      cheie: `axa:${fapt}`, fapt,
      enunt: e.op === "×" ? `${e.a} × ${e.b} = ? Fă ${e.a} salturi de câte ${e.b}, pornind de la 0.` : `${e.a} ${e.op} ${e.b} = ? Pornește de la ${e.a} și fă salturile pe axă.`,
      mecanica: { tip: "axaSalturi", start: e.start, salturi: e.salturi, de: e.de, pana: e.pana },
      raspuns: { tip: "construit", valoare: e.r },
      indicii: e.op === "×"
        ? [`Fiecare salt are ${e.b}.`, `Numără salturile: trebuie să fie ${e.a}.`, `${e.a} × ${e.b} = ${e.r}.`]
        : [`Desparte ${e.b} în zeci și unități: ${zeci ? `${zeci} ${zeci === 1 ? "zece" : "zeci"}` : ""}${zeci && unitati ? " și " : ""}${unitati ? `${unitati} ${unitati === 1 ? "unitate" : "unități"}` : ""}.`,
          `Fă ${zeci} ${zeci === 1 ? "salt" : "salturi"} de ${e.op}10, apoi ${unitati} ${unitati === 1 ? "salt" : "salturi"} de ${e.op}1.`, `${e.a} ${e.op} ${e.b} = ${e.r}.`],
      dificultate: dif(nivel, clasa),
    };
  },
};

export const blocuriSchimb: Subiect = {
  id: "op.blocuri",
  titlu: "Adun și scad cu blocuri (schimburi)",
  descriere: "10 unități → 1 zece la adunare; spargem o zece la scădere",
  domeniu: "operatii",
  clase: [1, 2, 3],
  icon: "🧱",
  exercitiu(rng, nivel, clasa) {
    const cuSute = clasa >= 2 && nivel !== "usor";
    const plus = rng.bool();
    let a: number, b: number;
    for (;;) {
      if (cuSute) { a = rng.int(110, 780); b = rng.int(15, Math.min(199, plus ? 999 - a : a - 5)); }
      else { a = rng.int(clasa === 1 && nivel === "usor" ? 11 : 15, 85); b = rng.int(5, plus ? 99 - a : a - 5); }
      const ok = plus ? a % 10 + (b % 10) >= 10 : a % 10 < b % 10;
      if (ok && b > 0 && (plus ? a + b <= (cuSute ? 999 : 99) : a - b > 0)) break;
    }
    const r = plus ? a + b : a - b;
    const z = Math.floor((b % 100) / 10), u = b % 10, sb = Math.floor(b / 100);
    const parti = `${sb ? `${sb} ${sb === 1 ? "sută" : "sute"}, ` : ""}${z} ${z === 1 ? "zece" : "zeci"} și ${u} ${u === 1 ? "unitate" : "unități"}`;
    return {
      cheie: `blc:${a}${plus ? "+" : "-"}${b}`, fapt: `${a}${plus ? "+" : "-"}${b}`,
      enunt: plus ? `Pe planșă este ${a}. Adaugă ${b} (${parti}), fă schimbul și citește rezultatul.` : `Pe planșă este ${a}. Ia ${b} (${parti}). Cât rămâne?`,
      mecanica: { tip: "plansa", mod: plus ? "adunare" : "scadere", a, b, cuSute },
      raspuns: { tip: "construit", valoare: r },
      indicii: plus
        ? [`Adaugă întâi ${parti}.`, `Ai ${(a % 10) + u} unități: schimbă 10 unități pe o zece.`, `${a} + ${b} = ${r}.`]
        : [`Ai ${a % 10} unități, dar trebuie să iei ${u}: nu ajung!`, `Sparge o zece în 10 unități, apoi ia ${parti}.`, `${a} − ${b} = ${r}.`],
      dificultate: dif(nivel, clasa, 1),
    };
  },
};

export const SUBIECTE_CONSTRUITE: Subiect[] = [barePeDesen, axaSalturi, blocuriSchimb];
