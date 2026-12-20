/**
 * Evaluarea inițială Mate cu Sens: generarea testului din harta abilităților și analiza rezultatului
 * (diagrama de diagnostic, interpretarea pentru părinte, planul pe 12 ședințe). Funcții pure.
 */
import { subiect } from "@/antrenament/registru";
import type { Exercitiu } from "@/antrenament/tipuri";
import { printabil } from "@/motor/generatoare/din-antrenament";
import { Rng } from "@/motor/rng";
import { DOMENII, NUME_NIVEL, type Abilitate, type Domeniu, type HartaClasa, type NivelMEM } from "@/continut/evaluare-initiala/harta";
import { seedDin } from "./generare";

export const ORDINE_DOMENII: Domeniu[] = ["N", "C", "F", "P", "G", "M", "D"];
const ORDINE_NIVEL: NivelMEM[] = ["B", "C", "A"];

/** 1 = corect, 0,5 = metodă corectă cu greșeală de calcul, 0 = greșit sau nerezolvat */
export type Punctaj = 0 | 0.5 | 1;
export type Culoare = "rosu" | "galben" | "verde";

export interface ItemEvaluare {
  /** numărul din test, de la 1 */
  nr: number;
  cod: string;
  nivel: NivelMEM;
  ex: Exercitiu;
  bonus: boolean;
}

/** Abilitățile în ordinea din test: pe domenii, apoi în ordinea hărții. */
export function abilitatiOrdonate(h: HartaClasa): Abilitate[] {
  return ORDINE_DOMENII.flatMap((d) => h.abilitati.filter((x) => x.domeniu === d && !x.bonus)).concat(h.abilitati.filter((x) => x.bonus));
}

export function genereazaEvaluare(h: HartaClasa, varianta = 1): ItemEvaluare[] {
  const rng = new Rng(seedDin(`evaluare-initiala:${h.clasa}:${varianta}`));
  const chei = new Set<string>();
  const out: ItemEvaluare[] = [];
  for (const abil of abilitatiOrdonate(h)) {
    const itemi = [...abil.itemi].sort((x, y) => ORDINE_NIVEL.indexOf(x.nivel) - ORDINE_NIVEL.indexOf(y.nivel));
    for (const it of itemi) {
      const sub = subiect(it.subiect);
      if (!sub) throw new Error(`Subiect inexistent în harta clasei ${h.clasa}: ${it.subiect}`);
      const clasa = it.clasa ?? h.clasa;
      let ex: Omit<Exercitiu, "subiectId"> | null = null;
      let rezerva: Omit<Exercitiu, "subiectId"> | null = null;
      for (let k = 0; k < 60; k++) {
        const e = sub.exercitiu(rng, it.gen, clasa);
        if (chei.has(e.cheie)) continue;
        if (printabil(e)) { ex = e; break; }
        rezerva ??= e;
      }
      ex ??= rezerva ?? sub.exercitiu(rng, it.gen, clasa);
      chei.add(ex.cheie);
      out.push({ nr: out.length + 1, cod: abil.cod, nivel: it.nivel, ex: { ...ex, subiectId: sub.id }, bonus: Boolean(abil.bonus) });
    }
  }
  return out;
}

export function culoareDin(procent: number): Culoare {
  return procent < 50 ? "rosu" : procent < 80 ? "galben" : "verde";
}

export const CULORI: Record<Culoare, { nume: string; sens: string; actiune: string }> = {
  rosu: { nume: "Roșu", sens: "În formare", actiune: "Prioritate în ședințele 1–4" },
  galben: { nume: "Galben", sens: "De bază / Consolidat", actiune: "Consolidare în ședințele 5–10" },
  verde: { nume: "Verde", sens: "Consolidat / Avansat", actiune: "Menținere și provocări" },
};

export interface RezultatItem { nr: number; nivel: NivelMEM; punctaj: Punctaj }

export interface RezultatAbilitate {
  abil: Abilitate;
  obtinut: number;
  maxim: number;
  procent: number;
  culoare: Culoare;
  /** cel mai înalt nivel la care itemul e rezolvat complet */
  nivelAtins: NivelMEM | null;
  itemi: RezultatItem[];
  interpretare: string;
}

export interface RezultatDomeniu { domeniu: Domeniu; nume: string; procent: number; culoare: Culoare; abilitati: RezultatAbilitate[]; acasa: string }

export interface RaportEvaluare {
  obtinut: number;
  maxim: number;
  procent: number;
  numar: Record<Culoare, number>;
  domenii: RezultatDomeniu[];
  bonus: RezultatAbilitate[];
  forte: RezultatAbilitate[];
  prioritati: RezultatAbilitate[];
  plan: { titlu: string; ce: string }[];
  rezumat: string;
  acasa: string[];
}

const procentDin = (o: number, m: number) => (m ? Math.round((o / m) * 100) : 0);

function interpreteaza(r: Omit<RezultatAbilitate, "interpretare">): string {
  const nivel = r.nivelAtins ? ` (nivel atins: ${NUME_NIVEL[r.nivelAtins]})` : "";
  if (r.culoare === "verde") return `${r.abil.parinte} Stăpânește bine abilitatea${nivel}.`;
  if (r.culoare === "galben") return `${r.abil.parinte} A pus bazele${nivel}, dar încă greșește la itemii mai grei. O consolidăm.`;
  return `${r.abil.parinte} Abilitatea e încă în formare și intră printre prioritățile planului.`;
}

function rezultatAbilitate(abil: Abilitate, itemi: ItemEvaluare[], punctaje: Record<number, Punctaj | undefined>): RezultatAbilitate {
  const ai = itemi.filter((x) => x.cod === abil.cod);
  const res: RezultatItem[] = ai.map((x) => ({ nr: x.nr, nivel: x.nivel, punctaj: punctaje[x.nr] ?? 0 }));
  const obtinut = res.reduce((s, x) => s + x.punctaj, 0);
  const maxim = res.length;
  const procent = procentDin(obtinut, maxim);
  const rezolvate = res.filter((x) => x.punctaj === 1).map((x) => x.nivel);
  const nivelAtins = [...ORDINE_NIVEL].reverse().find((n) => rezolvate.includes(n)) ?? null;
  const baza = { abil, obtinut, maxim, procent, culoare: culoareDin(procent), nivelAtins, itemi: res };
  return { ...baza, interpretare: interpreteaza(baza) };
}

export function analizeaza(h: HartaClasa, itemi: ItemEvaluare[], punctaje: Record<number, Punctaj | undefined>): RaportEvaluare {
  const toate = abilitatiOrdonate(h).map((abil) => rezultatAbilitate(abil, itemi, punctaje));
  const principale = toate.filter((r) => !r.abil.bonus);
  const bonus = toate.filter((r) => r.abil.bonus);

  const domenii: RezultatDomeniu[] = ORDINE_DOMENII.map((d) => {
    const ab = principale.filter((r) => r.abil.domeniu === d);
    const o = ab.reduce((s, r) => s + r.obtinut, 0);
    const m = ab.reduce((s, r) => s + r.maxim, 0);
    const procent = procentDin(o, m);
    return { domeniu: d, nume: DOMENII[d].nume, procent, culoare: culoareDin(procent), abilitati: ab, acasa: DOMENII[d].acasa };
  }).filter((d) => d.abilitati.length > 0);

  const obtinut = principale.reduce((s, r) => s + r.obtinut, 0);
  const maxim = principale.reduce((s, r) => s + r.maxim, 0);
  const procent = procentDin(obtinut, maxim);
  const numar = { rosu: 0, galben: 0, verde: 0 } as Record<Culoare, number>;
  principale.forEach((r) => numar[r.culoare]++);

  const forte = principale.filter((r) => r.culoare === "verde").sort((x, y) => y.procent - x.procent).slice(0, 3);
  const rosii = principale.filter((r) => r.culoare === "rosu").sort((x, y) => x.procent - y.procent);
  const galbene = principale.filter((r) => r.culoare === "galben").sort((x, y) => x.procent - y.procent);
  const prioritati = [...rosii, ...galbene].slice(0, 4);

  const lista = (r: RezultatAbilitate[]) => r.map((x) => `${x.abil.titlu} (${x.abil.cod})`).join("; ");
  const plan: RaportEvaluare["plan"] = [];
  const s14 = rosii.slice(0, 3);
  const s58 = [...rosii.slice(3), ...galbene].slice(0, 3);
  plan.push({ titlu: "Ședințele 1–4", ce: s14.length ? `Recuperăm: ${lista(s14)}.` : galbene.length ? `Consolidăm: ${lista(galbene.slice(0, 2))}.` : "Pornim direct cu provocări de nivel Avansat și cu materia clasei următoare." });
  plan.push({ titlu: "Ședințele 5–8", ce: s58.length ? `Consolidăm: ${lista(s58)}.` : "Aprofundăm cu probleme de nivel Avansat." });
  plan.push({ titlu: "Ședințele 9–12", ce: "Itemi de nivel Avansat, probleme mixte și pregătirea reevaluării de la ședința 12." });

  const pondere = numar.verde / Math.max(1, principale.length);
  const rezumat =
    procent >= 80
      ? `Rezultat foarte bun: ${procent}%. Copilul stăpânește ${numar.verde} din ${principale.length} abilități ale clasei. Planul pune accent pe provocări și pe trecerea la materia următoare.`
      : procent >= 50
        ? `Rezultat bun, cu loc de creștere: ${procent}%. ${numar.verde} abilități sunt sigure, ${numar.galben} sunt în consolidare și ${numar.rosu} sunt încă în formare. Lucrăm întâi golurile, apoi consolidăm.`
        : `Rezultatul arată goluri importante: ${procent}%. ${numar.rosu} abilități sunt încă în formare. ${pondere > 0 ? `Pornim de la ce face deja bine (${numar.verde} abilități sigure) și reluăm` : "Reluăm"} pas cu pas bazele clasei, începând cu prioritățile de mai jos.`;

  const domeniiSlabe = [...domenii].sort((x, y) => x.procent - y.procent).filter((d) => d.culoare !== "verde").slice(0, 2);
  const acasa = (domeniiSlabe.length ? domeniiSlabe : domenii.slice(0, 1)).map((d) => `${d.nume}: ${d.acasa}`);

  return { obtinut, maxim, procent, numar, domenii, bonus, forte, prioritati, plan, rezumat, acasa };
}
