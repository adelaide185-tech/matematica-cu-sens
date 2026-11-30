import type { Subiect } from "../tipuri";
import { dif } from "./comun";
import { descriereMaini, descriereNumar } from "@/motor/fingerMath";
import type { Clasa } from "@/motor/tipuri";
import type { Exercitiu, NivelJoc } from "../tipuri";

/**
 * Finger Math (fără soroban): dreapta = unitățile (mare = 5), stânga = zecile (mare = 50).
 * Clasa I: 0–99. Ușor: 0–9, doar mâna dreaptă. Mediu: 10–99, ambele mâini. Provocare: calcul pornind de la mâini.
 * Clasa a II-a: DOAR concentrul 10–1000 — sutele pe jetoane de 100, zecile și unitățile pe degete.
 *   Ușor: 10–99. Mediu: 100–999 (jetoane + mâini). Provocare: calcul cu zeci și unități pornind de la un număr 100–999.
 */
export const FM_DEGETE: Subiect = {
  id: "fm.degete",
  titlu: "Numerele pe degete",
  descriere: "Finger Math: dreapta = unități, stânga = zeci; degetul mare = 5 / 50",
  domeniu: "numeratie",
  clase: [1, 2],
  icon: "✋",
  exercitiu(rng, nivel, clasa) {
    if (clasa === 2) return exercitiuClasa2(rng, nivel, clasa);
    if (nivel === "provocare") {
      const plus = rng.bool();
      const b = rng.int(1, 9);
      const a = plus ? rng.int(10, 99 - b) : rng.int(10 + b, 99);
      const r = plus ? a + b : a - b;
      const semn = plus ? "+" : "−";
      return {
        cheie: `fm:calc:${a}${plus ? "+" : "-"}${b}`,
        fapt: `${a}${semn}${b}`,
        enunt: plus ? `Mâinile arată un număr. Mai adaugă ${b}. Cât obții?` : `Mâinile arată un număr. Coboară ${b}. Cât rămâne?`,
        mecanica: { tip: "degete", valoare: a },
        raspuns: { tip: "numar", valoare: r },
        indicii: [
          "Citește întâi numărul: zecile pe mâna stângă, unitățile pe mâna dreaptă.",
          `Mâinile arată ${a} (${descriereMaini(a)}). Acum calculează ${a} ${semn} ${b}.`,
          `${a} ${semn} ${b} = ${r}`,
        ],
        dificultate: dif(nivel, clasa, 1),
      };
    }
    const doarDreapta = nivel === "usor";
    const arata = rng.bool(0.5);
    // „arată 0” nu cere nicio atingere, deci butonul „Verifică” n-ar porni: la construcție pornim de la 1
    const n = doarDreapta ? rng.int(arata ? 1 : 0, 9) : rng.int(10, 99);
    if (arata) {
      return {
        cheie: `fm:arata:${n}`,
        fapt: String(n),
        enunt: `Arată pe degete numărul ${n}.`,
        mecanica: { tip: "degete", valoare: 0, interactiv: true, doarDreapta },
        raspuns: { tip: "construit", valoare: n },
        indicii: [
          doarDreapta ? "Degetul mare valorează 5, fiecare deget mic valorează 1." : "Începe cu zecile, pe mâna stângă: degetul mare = 50, fiecare deget = 10.",
          doarDreapta ? `${n} = ${n >= 5 ? `5 + ${n - 5}` : `${n} degete mici`}` : `${n} = ${Math.floor(n / 10) * 10} + ${n % 10}`,
          `Ridică: ${descriereMaini(n)}.`,
        ],
        dificultate: dif(nivel, clasa),
      };
    }
    return {
      cheie: `fm:citeste:${n}`,
      fapt: String(n),
      enunt: doarDreapta ? "Ce număr arată mâna?" : "Ce număr arată mâinile?",
      mecanica: { tip: "degete", valoare: n, doarDreapta },
      raspuns: { tip: "numar", valoare: n },
      indicii: [
        doarDreapta ? "Degetul mare valorează 5, fiecare deget mic valorează 1." : "Mâna stângă arată zecile, mâna dreaptă arată unitățile.",
        doarDreapta ? "Adună: 5 pentru degetul mare (dacă e ridicat) + câte degete mici vezi." : `Zecile: ${Math.floor(n / 10) * 10}. Unitățile: ${n % 10}.`,
        `${descriereMaini(n)} → ${n}`,
      ],
      dificultate: dif(nivel, clasa),
    };
  },
};

/** Clasa a II-a: numerele 10–999 (sutele pe jetoane), fără 0–9. */
function exercitiuClasa2(rng: Parameters<Subiect["exercitiu"]>[0], nivel: NivelJoc, clasa: Clasa): Omit<Exercitiu, "subiectId"> {
  if (nivel === "provocare") {
    const plus = rng.bool();
    const b = rng.bool() ? rng.int(1, 9) : rng.int(1, 5) * 10;
    const a = plus ? rng.int(100, 999 - b) : rng.int(Math.max(100, 10 + b), 999);
    const r = plus ? a + b : a - b;
    const semn = plus ? "+" : "−";
    return {
      cheie: `fm2:calc:${a}${plus ? "+" : "-"}${b}`,
      fapt: `${a}${plus ? "+" : "-"}${b}`,
      enunt: `Jetoanele și mâinile arată un număr. ${plus ? "Mai adaugă" : "Ia"} ${b}. Cât ${plus ? "obții" : "rămâne"}?`,
      mecanica: { tip: "degete", valoare: a },
      raspuns: { tip: "numar", valoare: r },
      indicii: [
        "Citește întâi numărul: sutele pe jetoane, zecile pe mâna stângă, unitățile pe mâna dreaptă.",
        `Numărul este ${a} (${descriereNumar(a)}). ${b >= 10 ? "Schimbi doar mâna zecilor" : "Schimbi mâna unităților"}, dacă nu treci peste ordin.`,
        `${a} ${semn} ${b} = ${r}`,
      ],
      dificultate: dif(nivel, clasa, 1),
    };
  }
  const cuSute = nivel === "mediu";
  const arata = rng.bool(0.5);
  const n = cuSute ? rng.int(101, 999) : rng.int(10, 99);
  if (arata) {
    return {
      cheie: `fm2:arata:${n}`,
      fapt: String(n),
      enunt: `Arată numărul ${n}${cuSute ? ": sutele cu jetoane, restul pe degete" : " pe degete"}.`,
      mecanica: { tip: "degete", valoare: 0, interactiv: true, cuSute },
      raspuns: { tip: "construit", valoare: n },
      indicii: [
        cuSute ? `${n} are ${Math.floor(n / 100)} sute: pune ${Math.floor(n / 100)} ${Math.floor(n / 100) === 1 ? "jeton" : "jetoane"} de 100.` : "Începe cu zecile, pe mâna stângă: degetul mare = 50, fiecare deget = 10.",
        `${n} = ${cuSute ? `${Math.floor(n / 100) * 100} + ` : ""}${Math.floor((n % 100) / 10) * 10} + ${n % 10}`,
        `${descriereNumar(n)}.`,
      ],
      dificultate: dif(nivel, clasa),
    };
  }
  return {
    cheie: `fm2:citeste:${n}`,
    fapt: String(n),
    enunt: cuSute ? "Ce număr arată jetoanele și mâinile?" : "Ce număr arată mâinile?",
    mecanica: { tip: "degete", valoare: n },
    raspuns: { tip: "numar", valoare: n },
    indicii: [
      cuSute ? "Jetoanele roșii sunt sutele; mâna stângă arată zecile, mâna dreaptă unitățile." : "Mâna stângă arată zecile, mâna dreaptă arată unitățile.",
      `${cuSute ? `Sutele: ${Math.floor(n / 100) * 100}. ` : ""}Zecile: ${Math.floor((n % 100) / 10) * 10}. Unitățile: ${n % 10}.`,
      `${descriereNumar(n)} → ${n}`,
    ],
    dificultate: dif(nivel, clasa),
  };
}

export const SUBIECTE_FINGER_MATH: Subiect[] = [FM_DEGETE];
