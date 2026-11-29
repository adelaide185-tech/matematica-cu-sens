/**
 * Feedback personalizat, v1 (determinist): recunoaște DE CE a greșit copilul și explică pas cu pas.
 * Funcționează pe „faptul” exercițiului (ex. „47+38”, „62-27”, „7x8”, „56:8”) și pe răspunsul dat.
 * Implementează contractul `FeedbackAI` din src/domeniu/ai.ts (v2 poate folosi un model de limbaj).
 */
import type { TipEroare } from "@/domeniu/progres";

export interface Diagnoza {
  eroare: TipEroare;
  /** o propoziție caldă, pentru copil: ce s-a întâmplat */
  mesaj: string;
  /** rezolvarea pas cu pas, cu numerele exercițiului */
  pasi: string[];
}

interface Fapt {
  a: number;
  op: "+" | "-" | "x" | ":";
  b: number;
  rezultat: number;
}

export function citesteFapt(fapt: string | undefined): Fapt | null {
  const m = /^(\d{1,5})\s*([+\-x×:−])\s*(\d{1,5})$/.exec((fapt ?? "").trim());
  if (!m) return null;
  const a = Number(m[1]);
  const b = Number(m[3]);
  const OP: Record<string, Fapt["op"]> = { "+": "+", "-": "-", "−": "-", x: "x", "×": "x", ":": ":" };
  const op = OP[m[2]];
  if (op === ":" && (b === 0 || a % b !== 0)) return null;
  const rezultat = op === "+" ? a + b : op === "-" ? a - b : op === "x" ? a * b : a / b;
  return { a, op, b, rezultat };
}

const cifre = (n: number) => String(n).split("").map(Number);
const U = (n: number) => n % 10;
const Z = (n: number) => Math.floor(n / 10) % 10;
const S = (n: number) => Math.floor(n / 100);
const inversat = (n: number) => Number(String(n).split("").reverse().join(""));

/** a − b cifră cu cifră, scăzând mereu cifra mică din cea mare (greșeala clasică fără împrumut) */
function scadereFaraImprumut(a: number, b: number): number {
  const ca = cifre(a).reverse();
  const cb = cifre(b).reverse();
  return Number(ca.map((x, i) => Math.abs(x - (cb[i] ?? 0))).reverse().join(""));
}

/** a + b cifră cu cifră, fără „ține minte” (47 + 38 → 75; sau 715 dacă a scris 15 la unități) */
function adunareFaraTransport(a: number, b: number): number[] {
  const ca = cifre(a).reverse();
  const cb = cifre(b).reverse();
  const n = Math.max(ca.length, cb.length);
  const sume = Array.from({ length: n }, (_, i) => (ca[i] ?? 0) + (cb[i] ?? 0));
  const taiat = Number(sume.map((s) => s % 10).reverse().join(""));
  const lipit = Number(sume.map(String).reverse().join(""));
  return [taiat, lipit];
}

function pasiAdunare(a: number, b: number): string[] {
  const r = a + b;
  if (a < 10 && b < 10) {
    const pana10 = 10 - Math.max(a, b);
    const mare = Math.max(a, b), mic = Math.min(a, b);
    return r > 10
      ? [`Pornim de la numărul mai mare: ${mare}.`, `Completăm până la 10: ${mare} + ${pana10} = 10.`, `Din ${mic} au mai rămas ${mic - pana10}.`, `10 + ${mic - pana10} = ${r}.`]
      : [`Pornim de la ${mare} și numărăm înainte ${mic}: ${Array.from({ length: mic }, (_, i) => mare + i + 1).join(", ")}.`, `${a} + ${b} = ${r}.`];
  }
  const pasi = [`Despărțim numerele în zeci și unități: ${a} = ${a - U(a)} + ${U(a)} și ${b} = ${b - U(b)} + ${U(b)}.`];
  const su = U(a) + U(b);
  pasi.push(`Unitățile: ${U(a)} + ${U(b)} = ${su}.${su >= 10 ? ` Avem ${su} unități, adică 1 zece și ${su - 10} unități. Zecea o „ținem minte”.` : ""}`);
  const zeci = a - U(a) + (b - U(b));
  pasi.push(`Zecile: ${a - U(a)} + ${b - U(b)} = ${zeci}${su >= 10 ? `, plus zecea ținută minte = ${zeci + 10}` : ""}.`);
  pasi.push(`Punem împreună: ${su >= 10 ? zeci + 10 : zeci} + ${su >= 10 ? su - 10 : su} = ${r}.`);
  pasi.push(`Proba: ${r} − ${b} = ${a}. ✔`);
  return pasi;
}

function pasiScadere(a: number, b: number): string[] {
  const r = a - b;
  if (a <= 20 && b < 10) {
    const panaLa10 = a - 10;
    return a > 10 && b > panaLa10
      ? [`Scădem întâi până la 10: ${a} − ${panaLa10} = 10.`, `Din ${b} mai avem de scăzut ${b - panaLa10}.`, `10 − ${b - panaLa10} = ${r}.`, `Proba: ${r} + ${b} = ${a}. ✔`]
      : [`Numărăm înapoi ${b} pași de la ${a}: ${Array.from({ length: b }, (_, i) => a - i - 1).join(", ")}.`, `${a} − ${b} = ${r}.`];
  }
  const pasi: string[] = [];
  if (U(a) < U(b)) {
    pasi.push(`La unități avem ${U(a)} − ${U(b)}: ${U(a)} e mai mic decât ${U(b)}, nu ajunge!`);
    pasi.push(`Împrumutăm 1 zece de la zeci: 1 zece = 10 unități. Acum avem ${U(a) + 10} unități.`);
    pasi.push(`Unitățile: ${U(a) + 10} − ${U(b)} = ${U(a) + 10 - U(b)}.`);
    pasi.push(`La zeci a rămas o zece mai puțin: ${Z(a) + 10 * S(a) - 1} − ${Z(b) + 10 * S(b)} = ${Z(a) + 10 * S(a) - 1 - Z(b) - 10 * S(b)} zeci.`);
  } else {
    pasi.push(`Unitățile: ${U(a)} − ${U(b)} = ${U(a) - U(b)}.`);
    pasi.push(`Zecile: ${Math.floor(a / 10)} − ${Math.floor(b / 10)} = ${Math.floor(a / 10) - Math.floor(b / 10)} zeci.`);
  }
  pasi.push(`Rezultatul: ${r}.`);
  pasi.push(`Proba: ${r} + ${b} = ${a}. ✔`);
  return pasi;
}

/** strategii de calcul pentru tabla înmulțirii (fapte cunoscute → fapt nou) */
function pasiInmultire(a: number, b: number): string[] {
  const r = a * b;
  const [mic, mare] = a <= b ? [a, b] : [b, a];
  const pasi = [`${a} × ${b} înseamnă ${b} grupe a câte ${a}: ${Array.from({ length: Math.min(b, 10) }, () => a).join(" + ")}${b > 10 ? " + …" : ""}.`];
  if (mic === 0) return [...pasi, `Orice număr înmulțit cu 0 dă 0.`];
  if (mic === 1) return [...pasi, `Înmulțit cu 1, numărul rămâne același: ${mare}.`];
  if (mic === 2) pasi.push(`Cu 2 = dublul: ${mare} + ${mare} = ${r}.`);
  else if (mic === 4) pasi.push(`Cu 4 = dublul dublului: ${mare} + ${mare} = ${2 * mare}, apoi ${2 * mare} + ${2 * mare} = ${r}.`);
  else if (mic === 5) pasi.push(`Cu 5 = jumătate din ×10: ${mare} × 10 = ${mare * 10}, jumătate din ${mare * 10} este ${r}.`);
  else if (mic === 8) pasi.push(`Cu 8 = dublăm de trei ori: ${mare} → ${2 * mare} → ${4 * mare} → ${r}.`);
  else if (mic === 9 || mare === 9) {
    const n = mic === 9 ? mare : mic;
    pasi.push(`Cu 9 = cu 10, minus o grupă: ${n} × 10 = ${n * 10}, ${n * 10} − ${n} = ${r}.`);
  } else if (mic === 10) pasi.push(`Cu 10 adăugăm un zero: ${r}.`);
  else if (mic === 3) pasi.push(`Cu 3 = dublul, plus încă o dată: ${mare} + ${mare} = ${2 * mare}, ${2 * mare} + ${mare} = ${r}.`);
  else pasi.push(`Pornim de la un fapt cunoscut: ${mic} × ${mare - 1} = ${mic * (mare - 1)}, apoi mai adăugăm o grupă: ${mic * (mare - 1)} + ${mic} = ${r}.`);
  pasi.push(`Deci ${a} × ${b} = ${r} (și ${b} × ${a} = ${r}).`);
  return pasi;
}

function pasiImpartire(a: number, b: number): string[] {
  const r = a / b;
  return [
    `${a} : ${b} înseamnă: împărțim ${a} în grupe egale de câte ${b}. Câte grupe ies?`,
    `Ne gândim la înmulțire: ce număr înmulțit cu ${b} dă ${a}?  ? × ${b} = ${a}`,
    `Din tabla lui ${b}: ${Array.from({ length: Math.min(r + 1, 10) }, (_, i) => `${b} × ${i + 1} = ${b * (i + 1)}`).slice(Math.max(0, r - 3), r).join(", ")}.`,
    `${r} × ${b} = ${a}, deci ${a} : ${b} = ${r}.`,
  ];
}

const MESAJ: Record<TipEroare, string> = {
  "fara-transport": "Ai adunat bine unitățile, dar ai uitat zecea „ținută minte”. Hai să vedem:",
  "fara-imprumut": "Ai scăzut cifra mică din cea mare la unități. Când nu ajung unitățile, împrumutăm o zece:",
  "operatie-gresita": "Uită-te încă o dată la semn: ai făcut altă operație. Pas cu pas:",
  "ordin-inversat": "Cifrele sunt bune, dar le-ai scris invers (zecile cu unitățile). Verifică ordinea:",
  "fapt-tabla": "E o greșeală de tablă. Hai s-o construim dintr-un fapt pe care îl știi:",
  aproape: "Foarte aproape! Ai greșit cu 1. Numără încă o dată, pas cu pas:",
  necunoscut: "Hai să rezolvăm împreună, pas cu pas:",
};

export function pasiRezolvare(f: Fapt): string[] {
  switch (f.op) {
    case "+": return pasiAdunare(f.a, f.b);
    case "-": return pasiScadere(f.a, f.b);
    case "x": return pasiInmultire(f.a, f.b);
    case ":": return pasiImpartire(f.a, f.b);
  }
}

/** Ce tip de greșeală e (fără mesaj). */
export function clasificaEroare(f: Fapt, dat: number): TipEroare {
  const { a, b, op, rezultat: r } = f;
  if (!Number.isFinite(dat) || dat === r) return "necunoscut";
  if (op === "+") {
    if (dat === a - b || dat === b - a || dat === a * b) return "operatie-gresita";
    if (U(a) + U(b) >= 10 || Z(a) + Z(b) >= 10) {
      if (adunareFaraTransport(a, b).includes(dat) || dat === r - 10 || dat === r - 100) return "fara-transport";
    }
  }
  if (op === "-") {
    if (dat === a + b) return "operatie-gresita";
    if (dat === scadereFaraImprumut(a, b) || dat === r + 10 || dat === r + 100) return "fara-imprumut";
  }
  if (op === "x") {
    if (dat === a + b) return "operatie-gresita";
    if (a <= 10 && b <= 10) return Math.abs(dat - r) === 1 ? "aproape" : "fapt-tabla";
  }
  if (op === ":") {
    if (dat === a * b || dat === a - b) return "operatie-gresita";
    if (b <= 10 && r <= 10) return Math.abs(dat - r) === 1 ? "aproape" : "fapt-tabla";
  }
  if (r >= 10 && dat !== r && inversat(dat) === r) return "ordin-inversat";
  if (Math.abs(dat - r) === 1) return "aproape";
  return "necunoscut";
}

/** Diagnoza completă: tip + mesaj + pași. null când exercițiul nu are un fapt aritmetic recunoscut. */
export function diagnosticheaza(fapt: string | undefined, dat: unknown): Diagnoza | null {
  const f = citesteFapt(fapt);
  if (!f) return null;
  const n = typeof dat === "number" ? dat : Number(String(dat ?? "").replace(",", "."));
  const eroare = Number.isFinite(n) ? clasificaEroare(f, n) : "necunoscut";
  return { eroare, mesaj: MESAJ[eroare], pasi: pasiRezolvare(f) };
}

export const NUME_EROARE: Record<TipEroare, string> = {
  "fara-transport": "Uită trecerea peste ordin la adunare („ține minte”)",
  "fara-imprumut": "Scade cifra mică din cea mare (fără împrumut)",
  "operatie-gresita": "Face altă operație decât cea cerută",
  "ordin-inversat": "Inversează zecile cu unitățile",
  "fapt-tabla": "Nu are automatizată tabla înmulțirii/împărțirii",
  aproape: "Greșeli de numărare (±1)",
  necunoscut: "Alte greșeli",
};
