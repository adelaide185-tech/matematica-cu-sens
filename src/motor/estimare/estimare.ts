/**
 * Estimare și metacogniție (Singapore Math: „reasonableness”).
 * Copilul spune întâi „cam cât o să iasă”, calculează exact, apoi verifică dacă rezultatul are sens.
 *
 * Pe clase (programa MEN, unde se potrivește natural):
 *  - I:   simțul numărului până la 20: rezultatul trece sau nu de 10; proba prin operația inversă;
 *  - II:  rotunjirea la zeci, estimarea sumei și a diferenței până la 100 / 1 000;
 *  - III: rotunjirea la sute (adunare, scădere) și estimarea produsului;
 *  - IV:  înmulțire și împărțire cu numere compatibile (252 : 6 ≈ 240 : 6 = 40); prinde erorile de 10×;
 *  - V:   aproximarea prin ordinul de mărime la numere mari.
 * Totul e determinist (seed): aceleași exerciții pe ecran, pe fișă și în barem.
 */
import type { Clasa } from "@/motor/tipuri";
import type { Rng } from "@/motor/rng";

export type OpEstimare = "+" | "-" | "×" | ":";
export type NivelEstimare = "usor" | "mediu" | "provocare";

export interface VariantaEstimare {
  valoare: number;
  eticheta: string;
  corecta: boolean;
}

export interface ProvocareEstimare {
  clasa: Clasa;
  op: OpEstimare;
  a: number;
  b: number;
  exact: number;
  /** estimarea corectă (la clasa I: pragul comparat, 10) */
  estimat: number;
  /** la clasa I nu rotunjim: comparăm rezultatul cu acest prag */
  prag?: number;
  /** numerele rotunjite (sau numărul compatibil, la împărțire) folosite la estimare */
  aRot: number;
  bRot: number;
  strategie: string;
  /** cum se face estimarea, pe numerele exercițiului */
  indiciu: string;
  /** întrebarea „are sens?” și proba prin operația inversă, cu rezultatul (după rezolvare) */
  intrebareSens: string;
  /** proba descrisă fără rezultat, ca indiciu: „rezultatul tău − 6 trebuie să dea 7” */
  proba: string;
  /** rezultatele exacte care „au sens” față de estimare */
  interval: { min: number; max: number };
  /** variantele de estimare din care alege copilul (exact una corectă), crescător */
  variante: VariantaEstimare[];
}

export const HARTA_ESTIMARE: Record<Clasa, { eticheta: string; operatii: OpEstimare[]; strategie: string; descriere: string }> = {
  1: { eticheta: "Simțul numărului (până la 20)", operatii: ["+", "-"], strategie: "Comparăm cu 10", descriere: "Rezultatul trece sau nu de 10? Apoi proba prin operația inversă." },
  2: { eticheta: "Rotunjim la zeci (până la 1 000)", operatii: ["+", "-"], strategie: "Rotunjim la cea mai apropiată zece", descriere: "Transformăm numerele în zeci întregi înainte să calculăm exact." },
  3: { eticheta: "Estimăm înainte să calculăm", operatii: ["+", "-", "×"], strategie: "Rotunjim la zeci sau la sute", descriere: "Spunem „cam cât ar trebui să iasă”, apoi facem calculul." },
  4: { eticheta: "Numere compatibile și erori de 10×", operatii: ["+", "-", "×", ":"], strategie: "Rotunjire și numere compatibile la împărțire", descriere: "Prindem zerourile lipsă sau în plus; alegem numere ușor de împărțit." },
  5: { eticheta: "Aproximare și controlul plauzibilității", operatii: ["+", "-", "×", ":"], strategie: "Estimăm prin ordinul de mărime", descriere: "Verificăm rezultatul final la numere mari și în probleme cu mărimi." },
};

export const rotunjeste = (n: number, baza: number) => Math.round(n / baza) * baza;
/** ordinul cel mai mare al numărului: 7 → 1, 47 → 10, 349 → 100 */
export const ordinMare = (n: number) => 10 ** Math.max(0, String(Math.abs(Math.trunc(n))).length - 1);
/** „ordinul de mărime” rotunjit: 47 → 50, 349 → 300, 2 443 → 2 000 */
export const rotunjesteLaOrdin = (n: number) => rotunjeste(n, ordinMare(n));

const fmt = (n: number) => (Math.abs(n) >= 10000 ? n.toLocaleString("ro-RO").replace(/\./g, " ") : String(n));
const numeBaza = (b: number) => (b === 10 ? "zeci" : b === 100 ? "sute" : b === 1000 ? "mii" : `${fmt(b)}`);
const SIMBOL: Record<OpEstimare, string> = { "+": "+", "-": "−", "×": "×", ":": ":" };
export const simbol = (op: OpEstimare) => SIMBOL[op];

/** Proba prin operația inversă, fără să dea rezultatul. */
function probaFaraRezultat(op: OpEstimare, a: number, b: number): string {
  if (op === "+") return `Fă proba: rezultatul tău − ${fmt(b)} trebuie să dea ${fmt(a)}.`;
  if (op === "-") return `Fă proba: rezultatul tău + ${fmt(b)} trebuie să dea ${fmt(a)}.`;
  if (op === "×") return `Fă proba: rezultatul tău : ${fmt(b)} trebuie să dea ${fmt(a)}.`;
  return `Fă proba: câtul tău × ${fmt(b)} trebuie să dea ${fmt(a)}.`;
}

function exactul(op: OpEstimare, a: number, b: number): number {
  return op === "+" ? a + b : op === "-" ? a - b : op === "×" ? a * b : a / b;
}

/** Variante „de ordin de mărime”: estimarea, de 10 ori mai mare și de 10 ori mai mică (eroarea zeroului uitat sau adăugat). */
function varianteOrdin(estimat: number): VariantaEstimare[] {
  const mica = estimat % 10 === 0 && estimat >= 10 ? estimat / 10 : estimat * 100;
  return [estimat, estimat * 10, mica]
    .map((v) => ({ valoare: v, eticheta: `≈ ${fmt(v)}`, corecta: v === estimat }))
    .sort((x, y) => x.valoare - y.valoare);
}

/** Variante „de rotunjire”: estimarea și două valori aflate la 2 trepte de rotunjire de ea. */
function varianteRotunjire(estimat: number, baza: number): VariantaEstimare[] {
  const pas = 2 * baza;
  const vecini = estimat - pas > 0 ? [estimat - pas, estimat + pas] : [estimat + pas, estimat + 2 * pas];
  return [estimat, ...vecini]
    .map((v) => ({ valoare: v, eticheta: `≈ ${fmt(v)}`, corecta: v === estimat }))
    .sort((x, y) => x.valoare - y.valoare);
}

/**
 * Construiește provocarea pentru un calcul dat. La adunare și scădere, `baza` este rotunjirea (10, 100, 1 000);
 * dacă lipsește, se alege după mărimea numerelor. La clasa I nu se rotunjește: se compară cu 10.
 */
export function construiesteProvocare(clasa: Clasa, op: OpEstimare, a: number, b: number, baza?: number): ProvocareEstimare {
  const exact = exactul(op, a, b);
  const s = SIMBOL[op];

  if (clasa === 1 && (op === "+" || op === "-")) {
    const prag = 10;
    const peste = exact > prag;
    const indiciu = op === "+"
      ? (a >= prag
        ? `Pornim deja de la ${a}, care e peste 10, și mai adăugăm: rezultatul trece de 10.`
        : `Lui ${a} îi lipsesc ${prag - a} până la 10. ${b} este ${b > prag - a ? "mai mult" : "mai puțin"} decât ${prag - a}, deci rezultatul ${peste ? "trece de 10" : "rămâne sub 10"}.`)
      : (a <= prag
        ? `Pornim de la ${a}, care nu trece de 10, și scădem: rezultatul rămâne sub 10.`
        : `Ca să coborâm de la ${a} la 10, scădem ${a - prag}. ${b} este ${b > a - prag ? "mai mult" : "mai puțin"} decât ${a - prag}, deci rezultatul ${peste ? "rămâne peste 10" : "ajunge sub 10"}.`);
    return {
      clasa, op, a, b, exact, estimat: prag, prag, aRot: a, bRot: b,
      strategie: HARTA_ESTIMARE[1].strategie,
      indiciu,
      intrebareSens: op === "+" ? `Fă proba prin scădere: ${exact} − ${b} = ${a}.` : `Fă proba prin adunare: ${exact} + ${b} = ${a}.`,
      proba: probaFaraRezultat(op, a, b),
      interval: peste ? { min: prag + 1, max: 20 } : { min: 0, max: prag - 1 },
      variante: [
        { valoare: 0, eticheta: "mai puțin de 10", corecta: !peste },
        { valoare: 1, eticheta: "mai mult de 10", corecta: peste },
      ],
    };
  }

  if (op === "+" || op === "-") {
    const bz = baza ?? (Math.max(a, b) >= 10000 ? 1000 : Math.max(a, b) >= 1000 ? 100 : 10);
    const aRot = rotunjeste(a, bz), bRot = rotunjeste(b, bz);
    const estimat = Math.max(0, op === "+" ? aRot + bRot : aRot - bRot);
    return {
      clasa, op, a, b, exact, estimat, aRot, bRot,
      strategie: `Rotunjim la ${numeBaza(bz)}`,
      indiciu: `Rotunjim: ${fmt(a)} ≈ ${fmt(aRot)}, iar ${fmt(b)} ≈ ${fmt(bRot)}. Deci ${fmt(aRot)} ${s} ${fmt(bRot)} = ${fmt(estimat)}.`,
      intrebareSens: op === "+"
        ? `Rezultatul tău e aproape de ${fmt(estimat)}? Verifică prin scădere: ${fmt(exact)} − ${fmt(b)} = ${fmt(a)}.`
        : `Are sens ca diferența să fie în jur de ${fmt(estimat)}? Verifică prin adunare: ${fmt(exact)} + ${fmt(b)} = ${fmt(a)}.`,
      proba: probaFaraRezultat(op, a, b),
      // fiecare număr se abate cu cel mult o jumătate de treaptă, deci exactul e la cel mult o treaptă de estimare
      interval: { min: Math.max(0, estimat - bz), max: estimat + bz },
      variante: varianteRotunjire(estimat, bz),
    };
  }

  if (op === "×") {
    const aRot = rotunjesteLaOrdin(a);
    const bRot = b >= 10 ? rotunjesteLaOrdin(b) : b;
    const estimat = aRot * bRot;
    return {
      clasa, op, a, b, exact, estimat, aRot, bRot,
      strategie: b >= 10 ? "Rotunjim ambii factori" : "Rotunjim factorul mare",
      indiciu: b >= 10
        ? `Rotunjim: ${fmt(a)} ≈ ${fmt(aRot)} și ${fmt(b)} ≈ ${fmt(bRot)}. Calculăm mintal: ${fmt(aRot)} × ${fmt(bRot)} = ${fmt(estimat)}.`
        : `Rotunjim ${fmt(a)} la ${fmt(aRot)}. Calculăm mintal: ${fmt(aRot)} × ${b} = ${fmt(estimat)}.`,
      intrebareSens: `Nu cumva lipsește sau e în plus un zero? Rezultatul trebuie să fie aproape de ${fmt(estimat)}. Proba: ${fmt(exact)} : ${fmt(b)} = ${fmt(a)}.`,
      proba: probaFaraRezultat(op, a, b),
      interval: { min: Math.floor(estimat * 0.6), max: Math.ceil(estimat * 1.6) },
      variante: varianteOrdin(estimat),
    };
  }

  // împărțire exactă: câtul rotunjit la ordinul lui dă numărul compatibil (252 : 6 → 240 : 6 = 40)
  const estimat = rotunjesteLaOrdin(exact);
  const compatibil = estimat * b;
  return {
    clasa, op, a, b, exact, estimat, aRot: compatibil, bRot: b,
    strategie: "Numere compatibile",
    indiciu: `Caută un număr apropiat de ${fmt(a)} care se împarte ușor la ${fmt(b)}: ${fmt(compatibil)}. Deci ${fmt(compatibil)} : ${fmt(b)} = ${fmt(estimat)}.`,
    intrebareSens: `Câtul tău seamănă cu ${fmt(estimat)}? Verifică prin înmulțire: ${fmt(exact)} × ${fmt(b)} = ${fmt(a)}.`,
    proba: probaFaraRezultat(op, a, b),
    interval: { min: Math.floor(estimat * 0.6), max: Math.ceil(estimat * 1.6) },
    variante: varianteOrdin(estimat),
  };
}

/** Rezultatul exact al copilului „are sens” față de estimare? (nu spune dacă e corect, doar dacă e plauzibil) */
export function areSens(rezultat: number, p: ProvocareEstimare): boolean {
  return Number.isFinite(rezultat) && rezultat >= p.interval.min && rezultat <= p.interval.max;
}

/** Feedback la estimarea aleasă. */
export function evalueazaEstimare(v: VariantaEstimare, p: ProvocareEstimare): { bine: boolean; mesaj: string } {
  if (v.corecta) {
    return { bine: true, mesaj: p.prag ? `Exact! Rezultatul este ${v.eticheta}. Acum calculează exact.` : `Foarte bine! Estimarea ${v.eticheta} e potrivită. Acum calculează exact.` };
  }
  return { bine: false, mesaj: `Aproape! ${p.indiciu} Acum calculează exact și compară.` };
}

/** Mesajul „Are sens?” pentru rezultatul scris de copil, înainte să apese Verifică. */
export function mesajSens(rezultat: number, p: ProvocareEstimare): { sens: boolean; mesaj: string } {
  if (areSens(rezultat, p)) {
    return { sens: true, mesaj: p.prag ? `Are sens: ${fmt(rezultat)} este ${rezultat > p.prag ? "peste" : "sub"} 10, cum ai estimat.` : `Are sens: ${fmt(rezultat)} e aproape de estimarea ≈ ${fmt(p.estimat)}.` };
  }
  return {
    sens: false,
    mesaj: p.prag
      ? `Hmm, ${fmt(rezultat)} nu se potrivește: rezultatul este ${p.exact > p.prag ? "mai mult" : "mai puțin"} de 10. ${p.proba}`
      : `Hmm, ${fmt(rezultat)} e departe de ≈ ${fmt(p.estimat)}. ${p.op === "×" || p.op === ":" ? "Numără zerourile! " : ""}Mai verifică înainte să apeși Verifică.`,
  };
}

// ───────── generatorul pe clase și niveluri ─────────

/** număr care nu e „rotund” (altfel estimarea nu mai are ce face) */
function nerotund(rng: Rng, min: number, max: number, baza: number): number {
  if (max < min) return -1; // interval gol: generatorul încearcă alte numere
  for (let k = 0; k < 50; k++) {
    const n = rng.int(min, max);
    if (n % baza !== 0) return n;
  }
  return min + 1;
}

/** Concentrul numeric al programei: niciun număr din exercițiu nu-l depășește. */
const CONCENTRU: Record<Clasa, number> = { 1: 20, 2: 1000, 3: 10000, 4: 100000, 5: 1000000 };

/** Alege operația și numerele potrivite clasei și nivelului. */
export function genereazaProvocare(rng: Rng, clasa: Clasa, nivel: NivelEstimare): ProvocareEstimare {
  const niv = nivel === "usor" ? 0 : nivel === "mediu" ? 1 : 2;
  for (let incercare = 0; incercare < 200; incercare++) {
    let op: OpEstimare;
    let a: number, b: number, baza: number | undefined;
    switch (clasa) {
      case 1: {
        op = rng.bool() ? "+" : "-";
        if (op === "+") { a = rng.int(2, niv === 0 ? 9 : 15); b = rng.int(2, Math.min(9, 20 - a)); }
        else { a = rng.int(11, 20); b = rng.int(1, niv === 0 ? 9 : Math.min(15, a - 1)); }
        break;
      }
      case 2: {
        op = rng.bool() ? "+" : "-";
        baza = 10;
        const max = niv === 2 ? 999 : 99;
        const min = niv === 2 ? 110 : 11;
        a = nerotund(rng, min, max, 10);
        b = nerotund(rng, niv === 2 ? 55 : 11, op === "+" ? max - a : a - 30, 10);
        break;
      }
      case 3: {
        op = rng.pick(niv === 0 ? ["+", "-"] as const : ["+", "-", "×"] as const);
        if (op === "×") { a = nerotund(rng, 12, niv === 2 ? 99 : 49, 10); b = rng.int(3, 9); }
        else { baza = 100; const max = niv === 0 ? 999 : 9999; a = nerotund(rng, niv === 0 ? 210 : 1100, max, 100); b = nerotund(rng, 110, op === "+" ? max - a : a - 300, 100); }
        break;
      }
      case 4: {
        op = rng.pick(niv === 0 ? ["×", ":"] as const : ["+", "-", "×", ":"] as const);
        if (op === "×") { a = nerotund(rng, niv === 2 ? 101 : 12, niv === 0 ? 99 : 999, 10); b = rng.int(3, 9); }
        else if (op === ":") { b = rng.int(3, 9); const q = nerotund(rng, 12, niv === 2 ? 199 : 99, 10); a = q * b; }
        else { baza = niv === 2 ? 1000 : 100; const max = niv === 2 ? 99999 : 9999; a = nerotund(rng, 1100, max, baza); b = nerotund(rng, 1100, op === "+" ? max - a : a - 3 * baza, baza); }
        break;
      }
      default: {
        op = rng.pick(["+", "-", "×", ":"] as const);
        if (op === "×") { a = nerotund(rng, 110, 999, 10); b = nerotund(rng, 12, 99, 10); }
        else if (op === ":") { b = nerotund(rng, 12, 49, 10); const q = nerotund(rng, 12, niv === 0 ? 99 : 299, 10); a = q * b; }
        else { baza = 1000; a = nerotund(rng, 11000, 999999, 1000); b = nerotund(rng, 11000, op === "+" ? 999999 - a : a - 3000, 1000); }
      }
    }
    if (!(a > 0 && b > 0)) continue;
    const p = construiesteProvocare(clasa, op, a, b, baza);
    if (Math.max(a, b, p.exact) > CONCENTRU[clasa]) continue;
    if (!Number.isInteger(p.exact) || p.exact < 0) continue;
    if (clasa === 1) { if (p.exact === 10 || p.exact > 20 || p.exact < 1) continue; }
    else {
      if (p.estimat <= 0) continue;
      // scăderile la care diferența e prea mică față de rotunjire nu se estimează cinstit
      if (op === "-" && p.exact < 3 * (baza ?? 10)) continue;
      if (!areSens(p.exact, p)) continue;
    }
    return p;
  }
  return construiesteProvocare(clasa, "+", clasa === 1 ? 7 : 47, clasa === 1 ? 6 : 38);
}

/**
 * Estimarea pentru un exercițiu de pe fișa de calcul (expresia „347 + 128”, „56 * 7”, „252 / 6”).
 * Întoarce null pentru expresiile care nu sunt o singură operație între două numere (combinate, ecuații).
 */
export function estimareDinExpresie(expresie: string, clasa: Clasa = 3): ProvocareEstimare | null {
  const m = /^(\d+) ([+\-*/]) (\d+)$/.exec(expresie.trim());
  if (!m) return null;
  const a = Number(m[1]), b = Number(m[3]);
  const op: OpEstimare = m[2] === "+" ? "+" : m[2] === "-" ? "-" : m[2] === "*" ? "×" : ":";
  if (op === ":" && (b === 0 || a % b !== 0)) return null;
  if (op === "-" && a < b) return null;
  // pe fișă rotunjim după mărimea numerelor; la numere de o cifră nu are rost estimarea
  if (Math.max(a, b) < 11) return null;
  return construiesteProvocare(clasa === 1 ? 2 : clasa, op, a, b);
}
