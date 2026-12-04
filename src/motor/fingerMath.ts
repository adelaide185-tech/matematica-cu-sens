/**
 * Finger Math – convenția „Mate cu Sens”:
 * - mâna DREAPTĂ = unitățile: degetul mare = 5, fiecare dintre celelalte patru degete = 1;
 * - mâna STÂNGĂ = zecile: degetul mare = 50, fiecare dintre celelalte patru degete = 10.
 * Cu două mâini se pot arăta numerele de la 0 la 99.
 * Degetele mici se ridică în ordine, pornind de lângă degetul mare: arătător, mijlociu, inelar, mic.
 */

export type NrDegete = 0 | 1 | 2 | 3 | 4;

export interface Mana {
  /** degetul mare este ridicat (5 la unități, 50 la zeci) */
  mare: boolean;
  /** câte dintre celelalte patru degete sunt ridicate */
  degete: NrDegete;
}

export interface Maini {
  /** zecile */
  stanga: Mana;
  /** unitățile */
  dreapta: Mana;
}

export const MAX_DEGETE = 99;

/** Valoarea unei mâini, în „unități de mână” (0–9). */
export function valoareMana(m: Mana): number {
  return (m.mare ? 5 : 0) + m.degete;
}

/** Mâna care arată cifra c (0–9). */
export function manaPentruCifra(c: number): Mana {
  if (!Number.isInteger(c) || c < 0 || c > 9) throw new RangeError(`Cifra trebuie să fie între 0 și 9, nu ${c}`);
  return { mare: c >= 5, degete: (c % 5) as NrDegete };
}

/** Cum arătăm numărul n (0–99) pe degete. */
export function inMaini(n: number): Maini {
  if (!Number.isInteger(n) || n < 0 || n > MAX_DEGETE) throw new RangeError(`Pe degete arătăm numere de la 0 la 99, nu ${n}`);
  return { stanga: manaPentruCifra(Math.floor(n / 10)), dreapta: manaPentruCifra(n % 10) };
}

/** Numărul arătat de două mâini. */
export function dinMaini(m: Maini): number {
  return valoareMana(m.stanga) * 10 + valoareMana(m.dreapta);
}

/**
 * Atingerea unui deget mic (1 = arătătorul … 4 = degetul mic), ca la mâna reală:
 * dacă atingi un deget coborât, se ridică el și toate cele dinaintea lui;
 * dacă atingi ultimul deget ridicat, coboară.
 */
export function atingeDeget(m: Mana, deget: 1 | 2 | 3 | 4): Mana {
  return { ...m, degete: (m.degete === deget ? deget - 1 : deget) as NrDegete };
}

export function atingeMare(m: Mana): Mana {
  return { ...m, mare: !m.mare };
}

/** Descrierea pentru copil: „stânga: degetul mare și 2 degete (70); dreapta: 3 degete (3)”. */
export function descriereMana(m: Mana, zeci: boolean): string {
  const v = valoareMana(m) * (zeci ? 10 : 1);
  if (!m.mare && m.degete === 0) return `${zeci ? "stânga" : "dreapta"}: niciun deget (0)`;
  const parti: string[] = [];
  if (m.mare) parti.push("degetul mare");
  if (m.degete) parti.push(m.degete === 1 ? "un deget" : `${m.degete} degete`);
  return `${zeci ? "stânga" : "dreapta"}: ${parti.join(" și ")} (${v})`;
}

/** Numerele 10–999 (clasa a II-a): sutele pe jetoane de 100, zecile și unitățile pe degete. */
export function descriereNumar(n: number): string {
  if (n < 100) return descriereMaini(n);
  const s = Math.floor(n / 100);
  const jetoane = `${s === 1 ? "un jeton" : `${s} jetoane`} de 100 (${s * 100})`;
  return n % 100 === 0 ? `${jetoane}; mâinile: niciun deget` : `${jetoane}; ${descriereMaini(n % 100)}`;
}

export function descriereMaini(n: number): string {
  const m = inMaini(n);
  return n < 10 ? descriereMana(m.dreapta, false) : `${descriereMana(m.stanga, true)}; ${descriereMana(m.dreapta, false)}`;
}
