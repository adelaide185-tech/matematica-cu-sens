/**
 * Clasa I · exerciții pe concentrele din programă (OMEN 3418/2013):
 * 0–10, 0–20 fără trecere, trecerea peste 10, 0–31, zeci întregi, 0–100 fără trecere, 0–100 cu trecere.
 * Fiecare subiect are trei niveluri: Start (ușor) · Antrenament (mediu) · Campion (provocare).
 * Metoda Mate cu Sens: întâi cu sprijin vizual (cadrul de 10, obiecte, balanța), apoi doar cu numere.
 */
import type { Rng } from "@/motor/rng";
import type { Exercitiu, Mecanica, NivelJoc, Subiect } from "../tipuri";
import { dif } from "./comun";

type Ex = Omit<Exercitiu, "subiectId">;
const SIMB = ["🍎", "⭐", "🌼", "🐞", "🍓", "🎈", "🐟", "🍪", "🚗", "🐤"];

/** Exercițiu de calcul pe un rând: „a + b = ?”, cu sau fără sprijin vizual. */
function calcul(o: { a: number; b: number; plus: boolean; cheie: string; indicii: [string, string]; nivel: NivelJoc; m?: Mecanica; extra?: number }): Ex {
  const { a, b, plus } = o;
  const r = plus ? a + b : a - b;
  const sem = plus ? "+" : "−";
  const enunt = `${a} ${sem} ${b} = ?`;
  return {
    cheie: o.cheie,
    fapt: `${a}${plus ? "+" : "-"}${b}`,
    enunt,
    mecanica: o.m ?? { tip: "expresie", text: `${a} ${sem} ${b}` },
    raspuns: { tip: "numar", valoare: r },
    indicii: [o.indicii[0], o.indicii[1], `${a} ${sem} ${b} = ${r}`],
    dificultate: dif(o.nivel, 1, o.extra ?? 0),
  };
}

/** Numărul care lipsește: „a + ? = s” sau „? − b = r” (cu proba). */
function lipsa(rng: Rng, a: number, b: number, plus: boolean, cheie: string, nivel: NivelJoc): Ex {
  if (plus) {
    const s = a + b;
    const stanga = rng.bool();
    const enunt = stanga ? `? + ${b} = ${s}` : `${a} + ? = ${s}`;
    const r = stanga ? a : b;
    return {
      cheie: `${cheie}:lipsa:${enunt}`, fapt: `${a}+${b}`, enunt,
      mecanica: { tip: "expresie", text: enunt.replace(" = ?", "") },
      raspuns: { tip: "numar", valoare: r },
      indicii: ["Ce număr, adunat, dă rezultatul? Gândește-te la scădere.", `${s} − ${stanga ? b : a} = ?`, `${s} − ${stanga ? b : a} = ${r}. Proba: ${a} + ${b} = ${s}`],
      dificultate: dif(nivel, 1, 1),
    };
  }
  const d = a - b;
  const sus = rng.bool();
  const enunt = sus ? `? − ${b} = ${d}` : `${a} − ? = ${d}`;
  const r = sus ? a : b;
  return {
    cheie: `${cheie}:lipsa:${enunt}`, fapt: `${a}-${b}`, enunt,
    mecanica: { tip: "expresie", text: enunt },
    raspuns: { tip: "numar", valoare: r },
    indicii: [sus ? "Din ce număr am scăzut? Adună înapoi ce s-a scăzut." : "Cât am scăzut? Din întreg scădem ce a rămas.", sus ? `${d} + ${b} = ?` : `${a} − ${d} = ?`, `${sus ? `${d} + ${b} = ${a}` : `${a} − ${d} = ${b}`}. Proba: ${a} − ${b} = ${d}`],
    dificultate: dif(nivel, 1, 1),
  };
}

const ORDINAL = ["primul", "al doilea", "al treilea", "al patrulea", "al cincilea", "al șaselea", "al șaptelea", "al optulea", "al nouălea", "al zecelea"];

// ───────────────────────── numerație ─────────────────────────

export const numara: Subiect = {
  id: "c1.numara",
  titlu: "Câte sunt?",
  descriere: "Numărăm obiecte până la 20, câte cinci",
  domeniu: "numeratie",
  clase: [1],
  icon: "🔢",
  exercitiu(rng, nivel) {
    const s = rng.pick(SIMB);
    if (nivel === "provocare") {
      const n = rng.int(3, 9);
      return {
        cheie: `numara-10:${s}:${n}`, fapt: `${n}+?=10`,
        enunt: "Câte mai trebuie ca să fie 10?",
        mecanica: { tip: "obiecte", elemente: Array(n).fill(s) },
        raspuns: { tip: "numar", valoare: 10 - n },
        indicii: ["Numără întâi câte sunt.", `Sunt ${n}. Numără mai departe până la 10: ${Array.from({ length: 10 - n }, (_, i) => n + i + 1).join(", ")}.`, `${n} + ${10 - n} = 10`],
        dificultate: dif(nivel, 1),
      };
    }
    const n = nivel === "usor" ? rng.int(1, 10) : rng.int(11, 20);
    return {
      cheie: `numara:${s}:${n}`, fapt: String(n),
      enunt: "Câte sunt? Numără și scrie numărul.",
      mecanica: { tip: "obiecte", elemente: Array(n).fill(s) },
      raspuns: { tip: "numar", valoare: n },
      indicii: ["Atinge fiecare obiect o singură dată și numără cu voce tare.", n > 10 ? "Numără întâi 10, apoi mai departe: 11, 12, …" : "Numără câte cinci: 5, apoi mai departe.", `Sunt ${n}.`],
      dificultate: dif(nivel, 1),
    };
  },
};

export const ordinal: Subiect = {
  id: "c1.ordinal",
  titlu: "Al câtelea?",
  descriere: "Numerele ordinale: primul, al doilea…",
  domeniu: "numeratie",
  clase: [1],
  icon: "🏁",
  exercitiu(rng, nivel) {
    const k = nivel === "usor" ? 5 : nivel === "mediu" ? 7 : 8;
    const rand = rng.shuffle(SIMB).slice(0, k);
    const p = rng.int(0, k - 1);
    if (nivel === "provocare" && rng.bool()) {
      const opt = rng.shuffle([rand[p], ...rng.shuffle(rand.filter((_, i) => i !== p)).slice(0, 3)]);
      return {
        cheie: `ordinal-cine:${rand.join("")}:${p}`, fapt: `loc${p + 1}`,
        enunt: `Numărând de la stânga, cine este ${ORDINAL[p]}?`,
        mecanica: { tip: "obiecte", elemente: rand },
        raspuns: { tip: "optiune", valoare: rand[p], optiuni: opt },
        indicii: ["Pune degetul pe primul din stânga.", `Numără: primul, al doilea, … până la ${ORDINAL[p]}.`, `${ORDINAL[p][0].toUpperCase()}${ORDINAL[p].slice(1)} este ${rand[p]}.`],
        dificultate: dif(nivel, 1),
      };
    }
    const dreapta = nivel !== "usor" && rng.bool(0.4);
    const loc = dreapta ? k - 1 - p : p;
    const opt = rng.shuffle([loc, ...rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter((x) => x !== loc && x < k)).slice(0, 3)]).map((x) => ORDINAL[x]);
    return {
      cheie: `ordinal:${rand.join("")}:${p}:${dreapta ? "d" : "s"}`, fapt: `loc${loc + 1}`,
      enunt: `Al câtelea este ${rand[p]}, numărând de la ${dreapta ? "dreapta" : "stânga"}?`,
      mecanica: { tip: "obiecte", elemente: rand },
      raspuns: { tip: "optiune", valoare: ORDINAL[loc], optiuni: opt },
      indicii: [`Începe să numeri din ${dreapta ? "dreapta" : "stânga"}.`, "Primul, al doilea, al treilea… până ajungi la el.", `${rand[p]} este ${ORDINAL[loc]}.`],
      dificultate: dif(nivel, 1),
    };
  },
};

// ───────────────────────── 0–10 ─────────────────────────

function pana10(plus: boolean): Subiect {
  return {
    id: plus ? "c1.plus10" : "c1.minus10",
    titlu: plus ? "Adunarea până la 10" : "Scăderea până la 10",
    descriere: plus ? "Punem împreună: cadrul de 10 și degetele" : "Luăm de la: tăiem și numărăm ce rămâne",
    domeniu: "operatii",
    clase: [1],
    icon: plus ? "➕" : "➖",
    exercitiu(rng, nivel) {
      const max = nivel === "usor" ? 6 : 10;
      const s = rng.int(2, max);
      const x = rng.int(1, s - 1);
      const [a, b] = plus ? [x, s - x] : [s, x];
      if (nivel === "provocare") return lipsa(rng, plus ? a : s, plus ? b : x, plus, plus ? "p10" : "m10", nivel);
      return calcul({
        a, b, plus, nivel, cheie: `${plus ? "p10" : "m10"}:${a}:${b}:${nivel}`,
        m: nivel === "usor" ? { tip: "cadru10", a, b, operatie: plus ? "+" : "−" } : undefined,
        indicii: plus
          ? [`Pornește de la ${Math.max(a, b)} și numără mai departe ${Math.min(a, b)} pași.`, `Arată ${a} pe degete, apoi ridică încă ${b}.`]
          : [`Ai ${a}. Taie ${b} și numără ce rămâne.`, `Numără înapoi de la ${a}, ${b} pași.`],
      });
    },
  };
}
export const plus10 = pana10(true);
export const minus10 = pana10(false);

export const perechi10: Subiect = {
  id: "c1.perechi10",
  titlu: "Prietenii lui 10",
  descriere: "Perechile de numere care fac 10",
  domeniu: "operatii",
  clase: [1],
  icon: "🤝",
  exercitiu(rng, nivel) {
    if (nivel === "mediu" && rng.bool(0.5)) {
      const a = rng.int(1, 9);
      const bune = `${a} și ${10 - a}`;
      const rele = rng.distinct(3, () => { const x = rng.int(1, 9); const y = rng.int(1, 9); return x + y === 10 ? `${x} și ${y + 1 > 9 ? y - 1 : y + 1}` : `${x} și ${y}`; }).filter((t) => t !== bune);
      return {
        cheie: `prieteni10-alege:${a}`, fapt: `${a}+${10 - a}`,
        enunt: "Care pereche de numere face 10?",
        mecanica: { tip: "expresie", text: "" },
        raspuns: { tip: "optiune", valoare: bune, optiuni: rng.shuffle([bune, ...rele.slice(0, 3)]) },
        indicii: ["Adună cele două numere din fiecare pereche.", "Prietenii lui 10: 1 și 9, 2 și 8, 3 și 7, 4 și 6, 5 și 5.", `${a} + ${10 - a} = 10`],
        dificultate: dif(nivel, 1),
      };
    }
    const tinta = nivel === "provocare" ? rng.pick([20, 30, 40, 50, 60, 70, 80, 90, 100]) : 10;
    const a = tinta === 10 ? rng.int(1, 9) : tinta - rng.int(1, 9);
    const b = tinta - a;
    const enunt = `${a} + ? = ${tinta}`;
    return {
      cheie: `prieteni10:${a}:${tinta}`, fapt: `${a}+${b}`, enunt,
      mecanica: tinta === 10 ? { tip: "cadru10", a, b, operatie: "+", lipsa: true } : { tip: "expresie", text: `${a} + ?` },
      raspuns: { tip: "numar", valoare: b },
      indicii: [tinta === 10 ? "Numără căsuțele goale din cadrul de 10." : `Uită-te doar la unități: ${a % 10} și cât fac 10?`, tinta === 10 ? `Prietenul lui ${a} este numărul care completează cadrul.` : `${a % 10} + ${b} = 10, deci ajungem la zecea următoare.`, `${a} + ${b} = ${tinta}`],
      dificultate: dif(nivel, 1),
    };
  },
};

// ───────────────────────── 0–20 fără trecere ─────────────────────────

function pana20(plus: boolean): Subiect {
  return {
    id: plus ? "c1.plus20" : "c1.minus20",
    titlu: plus ? "Adunarea 0–20, fără trecere" : "Scăderea 0–20, fără trecere",
    descriere: plus ? "O zece și câteva unități: 13 + 4" : "Scădem doar din unități: 17 − 5",
    domeniu: "operatii",
    clase: [1],
    icon: plus ? "➕" : "➖",
    exercitiu(rng, nivel) {
      // 1U ± U fără trecere: unitățile nu trec de 9 și nu „împrumută”
      if (nivel === "usor") {
        const u = rng.int(1, 9);
        const [a, b] = plus ? (rng.bool() ? [10, u] : [u, 10]) : [10 + u, u];
        return calcul({ a, b, plus, nivel, cheie: `${plus ? "p20" : "m20"}:${a}:${b}`, indicii: plus ? ["O zece și câteva unități.", `10 și ${u} formează ${10 + u}.`] : ["Luăm toate unitățile: rămâne zecea.", `${10 + u} = 10 + ${u}.`] });
      }
      const ua = rng.int(1, 8);
      const ub = plus ? rng.int(1, 9 - ua) : rng.int(1, ua);
      const a = 10 + ua;
      if (nivel === "provocare") {
        if (rng.bool()) return lipsa(rng, plus ? a : a, ub, plus, plus ? "p20" : "m20", nivel);
        // trei termeni: 12 + 3 + 4 / 18 − 2 − 3
        const c = plus ? rng.int(1, Math.max(1, 9 - ua - ub)) : rng.int(1, Math.max(1, ua - ub));
        if ((plus && ua + ub + c > 9) || (!plus && ua - ub - c < 0)) return lipsa(rng, a, ub, plus, plus ? "p20" : "m20", nivel);
        const sem = plus ? "+" : "−";
        const r = plus ? a + ub + c : a - ub - c;
        const intre = plus ? a + ub : a - ub;
        return {
          cheie: `${plus ? "p20" : "m20"}:3:${a}:${ub}:${c}`, fapt: `${a}${sem}${ub}${sem}${c}`,
          enunt: `${a} ${sem} ${ub} ${sem} ${c} = ?`,
          mecanica: { tip: "expresie", text: `${a} ${sem} ${ub} ${sem} ${c}` },
          raspuns: { tip: "numar", valoare: r },
          indicii: ["Calculează pe rând, de la stânga la dreapta.", `${a} ${sem} ${ub} = ${intre}`, `${intre} ${sem} ${c} = ${r}`],
          dificultate: dif(nivel, 1, 1),
        };
      }
      return calcul({
        a, b: ub, plus, nivel, cheie: `${plus ? "p20" : "m20"}:${a}:${ub}`,
        indicii: plus ? [`Zecea rămâne pe loc. Adunăm unitățile: ${ua} + ${ub} = ${ua + ub}.`, `1 zece și ${ua + ub} unități.`] : [`Zecea rămâne pe loc. Scădem unitățile: ${ua} − ${ub} = ${ua - ub}.`, `1 zece și ${ua - ub} unități.`],
      });
    },
  };
}
export const plus20 = pana20(true);
export const minus20 = pana20(false);

// ───────────────────────── trecerea peste 10 ─────────────────────────

function peste10(plus: boolean): Subiect {
  return {
    id: plus ? "c1.plus-peste10" : "c1.minus-peste10",
    titlu: plus ? "Adunarea cu trecere peste 10" : "Scăderea cu trecere peste 10",
    descriere: plus ? "Completăm întâi până la 10: 8 + 5 = 8 + 2 + 3" : "Coborâm întâi la 10: 13 − 5 = 13 − 3 − 2",
    domeniu: "operatii",
    clase: [1],
    icon: "🔟",
    exercitiu(rng, nivel) {
      const a0 = rng.int(nivel === "usor" ? 6 : 2, 9);
      const b0 = rng.int(11 - a0, 9);
      const s = a0 + b0; // 11–18
      if (nivel === "provocare") return lipsa(rng, plus ? a0 : s, plus ? b0 : b0, plus, plus ? "pp10" : "mp10", nivel);
      if (plus) {
        const pana = 10 - a0;
        return calcul({
          a: a0, b: b0, plus, nivel, cheie: `pp10:${a0}:${b0}:${nivel}`, extra: 1,
          m: nivel === "usor" ? { tip: "cadru10", a: a0, b: b0, operatie: "+" } : undefined,
          indicii: [`Completează întâi până la 10: ${a0} + ${pana} = 10.`, `Din ${b0} ai folosit ${pana}; mai rămân ${b0 - pana}. 10 + ${b0 - pana} = ?`],
        });
      }
      const ua = s - 10;
      return calcul({
        a: s, b: b0, plus, nivel, cheie: `mp10:${s}:${b0}:${nivel}`, extra: 1,
        m: nivel === "usor" ? { tip: "cadru10", a: s, b: b0, operatie: "−" } : undefined,
        indicii: [`Scoate întâi ${ua} ca să ajungi la 10: ${s} − ${ua} = 10.`, `Mai ai de scos ${b0 - ua}: 10 − ${b0 - ua} = ?`],
      });
    },
  };
}
export const plusPeste10 = peste10(true);
export const minusPeste10 = peste10(false);

// ───────────────────────── 0–31 ─────────────────────────

export const calcul31: Subiect = {
  id: "c1.calc31",
  titlu: "Calculăm până la 31",
  descriere: "Adunări și scăderi 0–31, fără și cu trecere",
  domeniu: "operatii",
  clase: [1],
  icon: "📅",
  exercitiu(rng, nivel) {
    const plus = rng.bool();
    const cuTrecere = nivel !== "usor";
    for (let g = 0; g < 50; g++) {
      const a = rng.int(cuTrecere ? 6 : 11, 29);
      const b = rng.int(2, 9);
      const r = plus ? a + b : a - b;
      if (r < 0 || r > 31) continue;
      const trece = plus ? (a % 10) + b > 9 : a % 10 < b;
      if (trece !== cuTrecere) continue;
      if (nivel === "provocare") return lipsa(rng, plus ? a : a, b, plus, "c31", nivel);
      const zeceUrm = plus ? Math.ceil((a + 1) / 10) * 10 : Math.floor(a / 10) * 10;
      return calcul({
        a, b, plus, nivel, cheie: `c31:${a}${plus ? "+" : "-"}${b}`, extra: cuTrecere ? 1 : 0,
        indicii: cuTrecere
          ? plus ? [`Mergi întâi până la ${zeceUrm}: ${a} + ${zeceUrm - a} = ${zeceUrm}.`, `Mai adaugi ${b - (zeceUrm - a)}.`] : [`Coboară întâi la ${zeceUrm}: ${a} − ${a - zeceUrm} = ${zeceUrm}.`, `Mai scazi ${b - (a - zeceUrm)}.`]
          : plus ? ["Zecile rămân pe loc; aduni unitățile.", `${a % 10} + ${b} = ${(a % 10) + b}`] : ["Zecile rămân pe loc; scazi din unități.", `${a % 10} − ${b} = ${(a % 10) - b}`],
      });
    }
    return calcul({ a: 21, b: 5, plus: true, nivel, cheie: "c31:21+5", indicii: ["Zecile rămân pe loc.", "1 + 5 = 6"] });
  },
};

// ───────────────────────── 0–100 fără trecere ─────────────────────────

export const zeci: Subiect = {
  id: "c1.zeci",
  titlu: "Zeci întregi",
  descriere: "3 zeci + 2 zeci = 5 zeci: 30 + 20 = 50",
  domeniu: "operatii",
  clase: [1],
  icon: "🔟",
  exercitiu(rng, nivel) {
    const plus = nivel === "usor" ? rng.bool(0.7) : rng.bool();
    const max = nivel === "usor" ? 5 : 10;
    const za = rng.int(2, max);
    const zb = plus ? rng.int(1, max - za > 0 ? max - za : 1) : rng.int(1, za - 1);
    if (plus && za + zb > 10) return calcul({ a: 40, b: 30, plus: true, nivel, cheie: "zeci:40+30", indicii: ["4 zeci + 3 zeci = 7 zeci.", "7 zeci = 70."] });
    const [a, b] = [za * 10, zb * 10];
    if (nivel === "provocare") return lipsa(rng, a, b, plus, "zeci", nivel);
    return calcul({
      a, b, plus, nivel, cheie: `zeci:${a}${plus ? "+" : "-"}${b}`,
      indicii: [`Gândește în zeci: ${za} zeci ${plus ? "+" : "−"} ${zb} zeci.`, `${za} ${plus ? "+" : "−"} ${zb} = ${plus ? za + zb : za - zb}, deci ${plus ? za + zb : za - zb} zeci.`],
    });
  },
};

export const zuU: Subiect = {
  id: "c1.zu-u",
  titlu: "ZU ± U, fără trecere",
  descriere: "Adunăm sau scădem doar unitățile: 43 + 5, 68 − 4",
  domeniu: "operatii",
  clase: [1],
  icon: "➕",
  exercitiu(rng, nivel) {
    const plus = nivel === "usor" ? true : rng.bool();
    const z = rng.int(2, 9);
    const ua = plus ? rng.int(0, 8) : rng.int(1, 9);
    const b = plus ? rng.int(1, 9 - ua) : rng.int(1, ua);
    const a = z * 10 + ua;
    if (nivel === "provocare") return lipsa(rng, a, b, plus, "zuu", nivel);
    return calcul({
      a, b, plus, nivel, cheie: `zuu:${a}${plus ? "+" : "-"}${b}`,
      indicii: [`Zecile (${z}) rămân pe loc.`, plus ? `Unitățile: ${ua} + ${b} = ${ua + b}.` : `Unitățile: ${ua} − ${b} = ${ua - b}.`],
    });
  },
};

export const zuZu: Subiect = {
  id: "c1.zu-zu",
  titlu: "ZU ± ZU, fără trecere",
  descriere: "Zeci cu zeci, unități cu unități: 34 + 25",
  domeniu: "operatii",
  clase: [1],
  icon: "🧮",
  exercitiu(rng, nivel) {
    const plus = rng.bool();
    const za = rng.int(2, 8);
    const zb = plus ? rng.int(1, 9 - za) : rng.int(1, za);
    const ua = plus ? rng.int(0, 8) : rng.int(1, 9);
    const ub = nivel === "usor" ? 0 : plus ? rng.int(1, 9 - ua) : rng.int(0, ua);
    const a = za * 10 + ua;
    const b = zb * 10 + ub;
    if (!plus && a - b < 0) return calcul({ a: 58, b: 23, plus: false, nivel, cheie: "zuzu:58-23", indicii: ["Zeci: 5 − 2 = 3.", "Unități: 8 − 3 = 5."] });
    if (nivel === "provocare") return lipsa(rng, a, b, plus, "zuzu", nivel);
    return calcul({
      a, b, plus, nivel, cheie: `zuzu:${a}${plus ? "+" : "-"}${b}`,
      indicii: [`Zecile: ${za} ${plus ? "+" : "−"} ${zb} = ${plus ? za + zb : za - zb}.`, `Unitățile: ${ua} ${plus ? "+" : "−"} ${ub} = ${plus ? ua + ub : ua - ub}.`],
    });
  },
};

// ───────────────────────── 0–100 cu trecere ─────────────────────────

function trecere100(plus: boolean): Subiect {
  return {
    id: plus ? "c1.trecere-plus" : "c1.trecere-minus",
    titlu: plus ? "Adunarea cu trecere peste ordin (0–100)" : "Scăderea cu trecere peste ordin (0–100)",
    descriere: plus ? "Prin zecea următoare: 37 + 5 = 37 + 3 + 2" : "Prin zecea dinainte: 42 − 7 = 42 − 2 − 5",
    domeniu: "operatii",
    clase: [1],
    icon: plus ? "⤴️" : "⤵️",
    exercitiu(rng, nivel) {
      for (let g = 0; g < 60; g++) {
        const zu = nivel !== "usor"; // la Antrenament și Campion: ZU ± ZU
        const a = rng.int(plus ? 12 : 21, plus ? 88 : 95);
        const b = zu ? rng.int(12, 49) : rng.int(3, 9);
        const r = plus ? a + b : a - b;
        if (r < 1 || r > 100) continue;
        const trece = plus ? (a % 10) + (b % 10) > 9 : a % 10 < b % 10;
        if (!trece || (plus && (a % 10) + (b % 10) === 10 && r === 100)) continue;
        if (nivel === "provocare") return lipsa(rng, plus ? a : a, b, plus, plus ? "tp" : "tm", nivel);
        if (plus) {
          const pana = 10 - (a % 10);
          const urm = a + pana;
          return calcul({
            a, b, plus, nivel, cheie: `tp:${a}+${b}`, extra: 1,
            indicii: zu
              ? [`Adună întâi zecile: ${a} + ${b - (b % 10)} = ${a + b - (b % 10)}.`, `Apoi unitățile, prin zecea următoare: ${a + b - (b % 10)} + ${b % 10} = ?`]
              : [`Mergi întâi până la ${urm}: ${a} + ${pana} = ${urm}.`, `Din ${b} ai folosit ${pana}; mai rămân ${b - pana}. ${urm} + ${b - pana} = ?`],
          });
        }
        const jos = a - (a % 10);
        return calcul({
          a, b, plus, nivel, cheie: `tm:${a}-${b}`, extra: 1,
          indicii: zu
            ? [`Scade întâi zecile: ${a} − ${b - (b % 10)} = ${a - b + (b % 10)}.`, `Apoi unitățile, prin zecea dinainte: ${a - b + (b % 10)} − ${b % 10} = ?`]
            : [`Coboară întâi la ${jos}: ${a} − ${a % 10} = ${jos}.`, `Mai ai de scăzut ${b - (a % 10)}: ${jos} − ${b - (a % 10)} = ?`],
        });
      }
      return calcul({ a: 37, b: 5, plus: true, nivel, cheie: "tp:37+5", indicii: ["37 + 3 = 40", "40 + 2 = 42"] });
    },
  };
}
export const trecerePlus = trecere100(true);
export const trecereMinus = trecere100(false);

export const completareZeci: Subiect = {
  id: "c1.completare",
  titlu: "Până la zecea următoare",
  descriere: "Cât îi lipsește lui 46 până la 50?",
  domeniu: "operatii",
  clase: [1],
  icon: "🪜",
  exercitiu(rng, nivel) {
    if (nivel === "provocare") {
      // descompunerea: 46 + 7 = 46 + 4 + ?
      const a = rng.int(2, 8) * 10 + rng.int(3, 9);
      const pana = 10 - (a % 10);
      const b = rng.int(pana + 1, 9);
      const enunt = `${a} + ${b} = ${a} + ${pana} + ?`;
      return {
        cheie: `compl-desc:${a}:${b}`, fapt: `${a}+${b}`, enunt,
        mecanica: { tip: "expresie", text: enunt },
        raspuns: { tip: "numar", valoare: b - pana },
        indicii: [`${a} + ${pana} = ${a + pana}: am ajuns la zecea următoare.`, `Din ${b} am folosit ${pana}.`, `${b} = ${pana} + ${b - pana}, deci ${a} + ${b} = ${a + pana} + ${b - pana} = ${a + b}`],
        dificultate: dif(nivel, 1, 1),
      };
    }
    const a = nivel === "usor" ? rng.int(11, 19) : rng.int(2, 9) * 10 + rng.int(1, 9);
    const zece = Math.ceil(a / 10) * 10;
    const enunt = `${a} + ? = ${zece}`;
    return {
      cheie: `compl:${a}`, fapt: `${a}+${zece - a}`, enunt,
      mecanica: nivel === "usor" ? { tip: "axa", de: zece - 10, pana: zece, pas: 1, marcaj: a } : { tip: "expresie", text: `${a} + ?` },
      raspuns: { tip: "numar", valoare: zece - a },
      indicii: [`Uită-te la unități: ${a % 10}. Cât îi lipsește până la 10?`, `${a % 10} + ${10 - (a % 10)} = 10`, `${a} + ${zece - a} = ${zece}`],
      dificultate: dif(nivel, 1),
    };
  },
};

// ───────────────────────── termeni, proba, ordinea termenilor ─────────────────────────

export const termen: Subiect = {
  id: "c1.termen",
  titlu: "Numărul care lipsește",
  descriere: "Balanța în echilibru: 0–10, 0–20, 0–100",
  domeniu: "operatii",
  clase: [1],
  icon: "⚖️",
  exercitiu(rng, nivel) {
    let a: number, b: number;
    if (nivel === "usor") { a = rng.int(1, 8); b = rng.int(1, 10 - a); }
    else if (nivel === "mediu") { a = rng.int(2, 15); b = rng.int(1, 20 - a); }
    else { a = rng.int(2, 7) * 10 + rng.int(0, 4); b = rng.int(1, 9 - Math.floor(a / 10)) * 10 + rng.int(0, 5); }
    const s = a + b;
    const tip = nivel === "usor" ? 0 : rng.int(0, 2);
    const [stanga, dreapta, r, rez] =
      tip === 0 ? [`${a} + ?`, String(s), b, `${s} − ${a} = ${b}`] :
      tip === 1 ? [`? − ${b}`, String(a), s, `${a} + ${b} = ${s}`] :
                  [`${s} − ?`, String(a), b, `${s} − ${a} = ${b}`];
    return {
      cheie: `c1termen:${tip}:${a}:${b}`, fapt: `${a}+${b}`,
      enunt: "Ce număr pui în locul semnului întrebării ca balanța să stea dreaptă?",
      mecanica: { tip: "balanta", stanga, dreapta, valStanga: tip === 0 ? s : a, valDreapta: tip === 0 ? s : a, necunoscut: "stanga" },
      raspuns: { tip: "numar", valoare: r },
      indicii: ["Balanța e dreaptă când talerele „cântăresc” la fel.", tip === 1 ? "Ce număr, dacă scazi din el, dă rezultatul? Adună înapoi." : "Folosește operația inversă: scăderea.", `${rez}. Proba: ${stanga.replace("?", String(r))} = ${dreapta}`],
      dificultate: dif(nivel, 1),
    };
  },
};

export const proba: Subiect = {
  id: "c1.proba",
  titlu: "Proba adunării și a scăderii",
  descriere: "Verificăm cu operația inversă",
  domeniu: "operatii",
  clase: [1],
  icon: "✅",
  exercitiu(rng, nivel) {
    const mare = nivel !== "usor";
    const a = mare ? rng.int(2, 6) * 10 + rng.int(0, 4) : rng.int(2, 9);
    let b = mare ? rng.int(1, 3) * 10 + rng.int(0, 5) : rng.int(1, 9);
    if (b === a) b += 1;
    const s = a + b;
    if (nivel === "provocare") {
      // e corect calculul? proba decide
      const gresit = rng.bool();
      const dat = gresit ? s + rng.pick(s >= 90 ? [-10, -1] : [-10, -1, 1, 10]) : s;
      return {
        cheie: `proba-af:${a}:${b}:${dat}`, fapt: `${a}+${b}`,
        enunt: `Radu a calculat: ${a} + ${b} = ${dat}. Fă proba. Este corect?`,
        mecanica: { tip: "expresie", text: `${a} + ${b} = ${dat}` },
        raspuns: { tip: "optiune", valoare: gresit ? "greșit" : "corect", optiuni: ["corect", "greșit"] },
        indicii: ["Proba adunării: din sumă scădem un termen; trebuie să obținem celălalt termen.", `${dat} − ${b} = ${dat - b}. Este ${a}?`, gresit ? `Nu: ${a} + ${b} = ${s}.` : `Da: ${s} − ${b} = ${a}.`],
        dificultate: dif(nivel, 1, 1),
      };
    }
    const plus = rng.bool();
    const op = plus ? `${a} + ${b} = ${s}` : `${s} − ${b} = ${a}`;
    const buna = plus ? `${s} − ${b} = ${a}` : `${a} + ${b} = ${s}`;
    // „b + a = s” (ordinea termenilor) și „s − a = b” sunt și ele probe acceptate la școală, deci nu apar ca variante greșite
    const rele = plus ? [`${s} + ${b} = ${s + b}`, `${s} + ${a} = ${s + a}`] : [`${s} + ${b} = ${s + b}`, `${a} + ${s} = ${a + s}`];
    const optiuni = rng.shuffle([buna, ...rele]);
    return {
      cheie: `proba:${plus ? "+" : "-"}:${a}:${b}`, fapt: `${a}+${b}`,
      enunt: `Care este proba pentru ${op}?`,
      mecanica: { tip: "expresie", text: op },
      raspuns: { tip: "optiune", valoare: buna, optiuni },
      indicii: [plus ? "Proba adunării se face prin scădere." : "Proba scăderii se face prin adunare.", plus ? "Din sumă scădem un termen." : "Adunăm diferența cu scăzătorul: trebuie să obținem descăzutul.", buna],
      dificultate: dif(nivel, 1),
    };
  },
};

export const ordineaTermenilor: Subiect = {
  id: "c1.ordine",
  titlu: "Ordinea termenilor",
  descriere: "3 + 5 = 5 + 3; grupăm prietenii lui 10",
  domeniu: "operatii",
  clase: [1],
  icon: "🔄",
  exercitiu(rng, nivel) {
    if (nivel === "usor") {
      const a = rng.int(2, 9);
      let b = rng.int(2, 9);
      if (b === a) b = a === 9 ? 8 : a + 1;
      const enunt = `${a} + ${b} = ${b} + ?`;
      return {
        cheie: `comut1:${a}:${b}`, fapt: `${Math.min(a, b)}+${Math.max(a, b)}`, enunt,
        mecanica: { tip: "expresie", text: enunt },
        raspuns: { tip: "numar", valoare: a },
        indicii: ["Dacă schimbăm ordinea termenilor, suma nu se schimbă.", `${a} + ${b} și ${b} + ${a} au aceiași termeni.`, `${a} + ${b} = ${b} + ${a} = ${a + b}`],
        dificultate: dif(nivel, 1),
      };
    }
    // trei termeni, doi sunt „prieteni” (fac 10 sau o zece întreagă): 7 + 6 + 3
    const x = rng.int(1, 9);
    const y = 10 - x;
    const z = nivel === "mediu" ? rng.int(2, 9) : rng.int(1, 6) * 10 + rng.int(1, 9);
    const termeni = rng.shuffle([x, y, z]);
    if (termeni[0] + termeni[1] === 10) termeni.reverse();
    const enunt = `${termeni.join(" + ")} = ?`;
    return {
      cheie: `comut3:${termeni.join("+")}`, fapt: termeni.join("+"), enunt,
      mecanica: { tip: "expresie", text: termeni.join(" + ") },
      raspuns: { tip: "numar", valoare: x + y + z },
      indicii: ["Caută doi termeni care fac împreună 10.", `${x} + ${y} = 10`, `10 + ${z} = ${10 + z}`],
      dificultate: dif(nivel, 1),
    };
  },
};

// ───────────────────────── adunări repetate, dublul și jumătatea ─────────────────────────

export const repetat: Subiect = {
  id: "c1.repetat",
  titlu: "Adunări repetate",
  descriere: "Grupe egale: 2 + 2 + 2",
  domeniu: "operatii",
  clase: [1],
  icon: "🔁",
  exercitiu(rng, nivel) {
    const s = rng.pick(SIMB);
    if (nivel === "provocare" && rng.bool()) {
      const cate = rng.pick([2, 3, 5]);
      const ori = rng.int(3, 5);
      const total = cate * ori;
      return {
        cheie: `scad-rep:${total}:${cate}`, fapt: `${total}-${cate}rep`,
        enunt: `Ai ${total} bomboane și dai câte ${cate} fiecărui copil. Câți copii primesc bomboane?`,
        mecanica: { tip: "expresie", text: Array(ori + 1).fill(0).map((_, i) => total - i * cate).join(" → ") },
        raspuns: { tip: "numar", valoare: ori },
        indicii: [`Scade ${cate} de mai multe ori, până ajungi la 0.`, `Numără de câte ori ai scăzut ${cate}.`, `${Array(ori).fill(0).map((_, i) => `${total - i * cate} − ${cate} = ${total - (i + 1) * cate}`).join("; ")}: de ${ori} ori.`],
        dificultate: dif(nivel, 1, 1),
      };
    }
    const cate = nivel === "usor" ? rng.int(2, 3) : rng.pick([2, 3, 4, 5, 10]);
    const grupe = nivel === "usor" ? rng.int(2, 4) : rng.int(3, 5);
    const suma = Array(grupe).fill(cate).join(" + ");
    return {
      cheie: `rep:${grupe}x${cate}`, fapt: `${grupe}x${cate}`,
      enunt: `${suma} = ?`,
      mecanica: { tip: "grupe", grupe, cate, simbol: s },
      raspuns: { tip: "numar", valoare: grupe * cate },
      indicii: [`Sunt ${grupe} grupe a câte ${cate}.`, `Numără din ${cate} în ${cate}: ${Array.from({ length: grupe }, (_, i) => (i + 1) * cate).join(", ")}.`, `${suma} = ${grupe * cate}`],
      dificultate: dif(nivel, 1),
    };
  },
};

export const dublu: Subiect = {
  id: "c1.dublu",
  titlu: "Dublul și jumătatea",
  descriere: "Dublul lui 4 este 8; jumătatea lui 8 este 4",
  domeniu: "operatii",
  clase: [1],
  icon: "🪞",
  exercitiu(rng, nivel) {
    const s = rng.pick(SIMB);
    const max = nivel === "usor" ? 5 : nivel === "mediu" ? 10 : 50;
    const n = nivel === "provocare" ? rng.pick([10, 15, 20, 25, 30, 40, 50]) : rng.int(1, max);
    const dublul = rng.bool(nivel === "usor" ? 0.7 : 0.5);
    const enunt = dublul ? `Care este dublul lui ${n}?` : `Care este jumătatea lui ${2 * n}?`;
    return {
      cheie: `dublu:${dublul ? "d" : "j"}:${n}`, fapt: `${n}+${n}`, enunt,
      mecanica: nivel === "provocare" ? { tip: "expresie", text: dublul ? `${n} + ${n}` : `${2 * n} = ? + ?` } : { tip: "perechi", n: 2 * n, simbol: s },
      raspuns: { tip: "numar", valoare: dublul ? 2 * n : n },
      indicii: [dublul ? "Dublul înseamnă de două ori: adunăm numărul cu el însuși." : "Jumătatea: împărțim în două părți egale.", dublul ? `${n} + ${n} = ?` : `Ce număr adunat cu el însuși dă ${2 * n}?`, dublul ? `${n} + ${n} = ${2 * n}` : `${n} + ${n} = ${2 * n}, deci jumătatea lui ${2 * n} este ${n}.`],
      dificultate: dif(nivel, 1),
    };
  },
};

// ───────────────────────── orientare spațială și linii ─────────────────────────

export const pozitii: Subiect = {
  id: "c1.pozitii",
  titlu: "Unde se află?",
  descriere: "Stânga, dreapta, între; interior, exterior, pe margine",
  domeniu: "geometrie",
  clase: [1],
  icon: "🧭",
  exercitiu(rng, nivel) {
    if (nivel === "usor" || (nivel === "mediu" && rng.bool(0.4))) {
      const rand = rng.shuffle(SIMB).slice(0, 4);
      const p = rng.int(1, 2);
      const intre = nivel === "mediu";
      const stanga = rng.bool();
      const valoare = intre ? rand[p] : stanga ? rand[p - 1] : rand[p + 1];
      const enunt = intre ? `Cine se află între ${rand[p - 1]} și ${rand[p + 1]}?` : `Cine se află la ${stanga ? "stânga" : "dreapta"} lui ${rand[p]}?`;
      return {
        cheie: `poz:${rand.join("")}:${p}:${intre ? "i" : stanga ? "s" : "d"}`, fapt: enunt, enunt,
        mecanica: { tip: "obiecte", elemente: rand },
        raspuns: { tip: "optiune", valoare, optiuni: rng.shuffle([...rand]) },
        indicii: ["Mâna stângă e mâna cu care NU scrii (de obicei). Arată cu ea spre stânga.", intre ? "„Între” înseamnă la mijloc, cu un vecin în fiecare parte." : `Pune degetul pe ${rand[p]} și mută-l un loc spre ${stanga ? "stânga" : "dreapta"}.`, `Răspuns: ${valoare}`],
        dificultate: dif(nivel, 1),
      };
    }
    const forma = rng.pick(["cerc", "patrat", "triunghi"] as const);
    const unde = nivel === "provocare" ? rng.pick(["interior", "exterior", "frontiera"] as const) : rng.pick(["interior", "exterior"] as const);
    const simbol = rng.pick(SIMB);
    const NUME = { interior: "în interior", exterior: "în exterior", frontiera: "pe margine (frontieră)" };
    const optiuni = nivel === "provocare" ? Object.values(NUME) : [NUME.interior, NUME.exterior];
    return {
      cheie: `interior:${forma}:${unde}:${simbol}`, fapt: unde,
      enunt: `Unde se află ${simbol} față de ${forma === "cerc" ? "cerc" : forma === "patrat" ? "pătrat" : "triunghi"}?`,
      mecanica: { tip: "pozitie", forma, unde, simbol },
      raspuns: { tip: "optiune", valoare: NUME[unde], optiuni },
      indicii: ["Interiorul este „înăuntru”, exteriorul este „afară”.", "Frontiera este chiar linia care desparte interiorul de exterior.", `${simbol} este ${NUME[unde]}.`],
      dificultate: dif(nivel, 1),
    };
  },
};

export const linii: Subiect = {
  id: "c1.linii",
  titlu: "Linii: dreaptă, curbă, frântă",
  descriere: "Linii deschise și închise; orizontal, vertical, oblic",
  domeniu: "geometrie",
  clase: [1],
  icon: "〰️",
  exercitiu(rng, nivel) {
    if (nivel === "mediu" && rng.bool(0.5)) {
      const orientare = rng.pick(["orizontala", "verticala", "oblica"] as const);
      const NUME = { orizontala: "orizontală", verticala: "verticală", oblica: "oblică" };
      return {
        cheie: `orient:${orientare}`, fapt: orientare,
        enunt: "Cum este așezată linia dreaptă?",
        mecanica: { tip: "traseu", fel: "dreapta", orientare },
        raspuns: { tip: "optiune", valoare: NUME[orientare], optiuni: Object.values(NUME) },
        indicii: ["Orizontală: culcată, ca linia orizontului. Verticală: în picioare, ca un copac.", "Oblică: înclinată, ca un tobogan.", `Linia este ${NUME[orientare]}.`],
        dificultate: dif(nivel, 1),
      };
    }
    if (nivel === "provocare") {
      const fel = rng.pick(["curba", "franta"] as const);
      const inchisa = rng.bool();
      return {
        cheie: `inchisa:${fel}:${inchisa}:${rng.int(0, 2)}`, fapt: `${fel}${inchisa}`,
        enunt: "Linia este închisă sau deschisă?",
        mecanica: { tip: "traseu", fel, inchisa },
        raspuns: { tip: "optiune", valoare: inchisa ? "închisă" : "deschisă", optiuni: ["închisă", "deschisă"] },
        indicii: ["Pune degetul pe un capăt și urmărește linia.", "Linia închisă nu are capete: te întorci de unde ai plecat.", `Linia este ${inchisa ? "închisă" : "deschisă"}.`],
        dificultate: dif(nivel, 1),
      };
    }
    const fel = rng.pick(["dreapta", "curba", "franta"] as const);
    const NUME = { dreapta: "dreaptă", curba: "curbă", franta: "frântă" };
    const orientare = rng.pick(["orizontala", "verticala", "oblica"] as const);
    return {
      cheie: `linieC1:${fel}:${orientare}`, fapt: fel,
      enunt: "Ce fel de linie este?",
      mecanica: { tip: "traseu", fel, orientare },
      raspuns: { tip: "optiune", valoare: NUME[fel], optiuni: Object.values(NUME) },
      indicii: ["Dreaptă: ca o riglă. Curbă: ca un șarpe. Frântă: din bucăți drepte, cu colțuri.", "Are colțuri? Este rotunjită?", `Linia este ${NUME[fel]}.`],
      dificultate: dif(nivel, 1),
    };
  },
};

export const SUBIECTE_CLASA1: Subiect[] = [
  numara, ordinal, plus10, minus10, perechi10, plus20, minus20, plusPeste10, minusPeste10, calcul31,
  zeci, zuU, zuZu, trecerePlus, trecereMinus, completareZeci, termen, proba, ordineaTermenilor, repetat, dublu, pozitii, linii,
];
