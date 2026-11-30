/**
 * Calcul prin rotunjire (compensare), scris UNUL SUB ALTUL:
 *   47 + 29 = ?
 *   29 → 30   (am adăugat 1)
 *   47 + 30 = 77
 *   77 − 1 = 76        ← scădem cât am adăugat la rotunjire
 * La scădere: 83 − 29 → 83 − 30 = 53, apoi 53 + 1 = 54 (am scăzut 1 în plus, îl adunăm înapoi).
 * Rotunjim la 10 (…8, …9) sau la 100 (…98, …99, 195–199).
 */
import type { Clasa } from "@/motor/tipuri";
import type { Rng } from "@/motor/rng";
import type { NivelJoc, Subiect } from "../tipuri";
import { dif } from "./comun";

export interface DateCompensare { a: number; b: number; op: "+" | "-"; rot: number }

export const pasiCompensare = ({ a, b, op, rot }: DateCompensare) => {
  const adaos = rot - b;
  const partial = op === "+" ? a + rot : a - rot;
  const final = op === "+" ? partial - adaos : partial + adaos;
  return { adaos, partial, final };
};

export function genereazaCompensare(rng: Rng, nivel: NivelJoc, clasa: Clasa): DateCompensare {
  for (;;) {
    const op: "+" | "-" = nivel === "usor" && clasa === 2 ? "+" : rng.bool() ? "+" : "-";
    const laSuta = (nivel === "provocare" || clasa >= 3) && rng.bool(0.5);
    let a: number, b: number, rot: number;
    if (laSuta) {
      rot = rng.int(1, clasa >= 3 ? 4 : 3) * 100;
      b = rot - rng.int(1, rot > 100 ? 5 : 3); // 97–99, 195–199…
      a = op === "+" ? rng.int(105, 999 - b) : rng.int(rot + 5, 999);
    } else {
      const treiCifre = nivel === "provocare" || clasa >= 3;
      rot = treiCifre ? rng.int(2, 15) * 10 : rng.int(2, nivel === "usor" ? 6 : 8) * 10;
      b = rot - rng.int(1, 2); // …8 sau …9
      a = treiCifre
        ? (op === "+" ? rng.int(120, 999 - b) : rng.int(rot + 20, 999))
        : (op === "+" ? rng.int(11, 100 - b) : rng.int(rot + 1, 99));
    }
    const d = { a, b, op, rot };
    const { final } = pasiCompensare(d);
    if (a > 0 && b > 0 && final >= 0 && final <= 1000 && a % 10 !== 0) return d;
  }
}

export const compensare: Subiect = {
  id: "op.compensare",
  titlu: "Calcul prin rotunjire (unul sub altul)",
  descriere: "Rotunjesc la 10 sau 100, calculez, apoi scad (sau adun) cât am rotunjit",
  domeniu: "operatii",
  clase: [2, 3],
  icon: "🎯",
  exercitiu(rng, nivel, clasa) {
    const d = genereazaCompensare(rng, nivel, clasa);
    const { adaos, partial, final } = pasiCompensare(d);
    const s = d.op === "+" ? "+" : "−";
    const inapoi = d.op === "+" ? "−" : "+";
    // pe ecran, de cele mai multe ori copilul completează toți pașii; restul (și pe fișe) — doar rezultatul, cu pașii de completat pe hârtie
    const interactiv = rng.bool(0.75);
    return {
      cheie: `cmp:${d.a}${d.op}${d.b}`,
      fapt: `${d.a}${d.op}${d.b}`,
      enunt: `Calculează prin rotunjire: ${d.a} ${s} ${d.b}`,
      mecanica: { tip: "compensare", ...d, interactiv },
      raspuns: interactiv ? { tip: "construit", valoare: final } : { tip: "numar", valoare: final },
      indicii: [
        `${d.b} e aproape de ${d.rot}. Rotunjim: ${d.b} → ${d.rot} (am adăugat ${adaos}).`,
        `${d.a} ${s} ${d.rot} = ${partial}. ${d.op === "+" ? `Am adunat cu ${adaos} prea mult, deci scădem ${adaos}.` : `Am scăzut cu ${adaos} prea mult, deci adunăm ${adaos} înapoi.`}`,
        `${d.b} → ${d.rot} (+${adaos}); ${d.a} ${s} ${d.rot} = ${partial}; ${partial} ${inapoi} ${adaos} = ${final}`,
      ],
      dificultate: dif(nivel, clasa),
    };
  },
};
