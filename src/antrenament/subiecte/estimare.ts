/**
 * „Estimez, apoi calculez” (Singapore Math: metacogniție și plauzibilitate), clasele I–V.
 * Pasul 1: copilul alege cam cât o să iasă (la clasa I: dacă rezultatul trece de 10).
 * Pasul 2: calculează exact și întreabă „Are sens?” față de estimare, înainte de Verifică.
 * Răspunsul punctat este rezultatul exact; estimarea e formativă (feedback, fără puncte pierdute).
 */
import { genereazaProvocare, simbol } from "@/motor/estimare/estimare";
import type { Subiect } from "../tipuri";
import { dif } from "./comun";

const FAPT: Record<string, string> = { "+": "+", "-": "-", "×": "x", ":": ":" };

export const estimare: Subiect = {
  id: "est.inainte",
  titlu: "Estimez, apoi calculez",
  descriere: "Cam cât o să iasă? Estimez, calculez exact și verific dacă are sens",
  domeniu: "operatii",
  clase: [1, 2, 3, 4, 5],
  icon: "🎯",
  exercitiu(rng, nivel, clasa) {
    const p = genereazaProvocare(rng, clasa, nivel);
    const calcul = `${p.a} ${simbol(p.op)} ${p.b}`;
    return {
      cheie: `est:${p.a}${FAPT[p.op]}${p.b}`,
      fapt: `${p.a}${FAPT[p.op]}${p.b}`,
      enunt: clasa === 1 ? "Gândește întâi: trece rezultatul de 10? Apoi calculează." : "Estimează întâi, apoi calculează exact.",
      mecanica: { tip: "estimare", p },
      raspuns: { tip: "construit", valoare: p.exact },
      indicii: [p.indiciu, p.proba, `${calcul} = ${p.exact}. ${p.intrebareSens}`],
      dificultate: dif(nivel, clasa, p.op === "×" || p.op === ":" ? 1 : 0),
    };
  },
};
