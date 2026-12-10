/**
 * Șabloane rapide pentru generatorul de calcul, pe concentrele programei.
 * Numărul de exerciții e ales ca intervalul să permită exerciții diferite
 * (la 0–10 există doar câteva zeci de adunări distincte; la 200 s-ar repeta majoritatea).
 */
import { blocImplicit } from "./config";
import curriculum from "@/continut/clasa-1/curriculum.json";
import type { Bloc, TipOperatie } from "./tipuri";

export interface Sablon {
  id: string;
  titlu: string;
  descriere: string;
  /** titlul fișei */
  antet: string;
  amesteca?: boolean;
  blocuri: Bloc[];
}

const b = (tip: TipOperatie, nr: number, p: Partial<Bloc> = {}): Bloc => ({ ...blocImplicit(tip), nr, ...p });

const lectii = curriculum.capitole.flatMap(c => c.lectii);
const ad = (id: string, descriere: string, blocuri: Bloc[]): Sablon => {
  const lectie = lectii.find(l => l.id === id);
  if (!lectie) throw new Error("Lecție necunoscută: " + id);
  return { id, titlu: lectie.titlu, antet: lectie.titlu, descriere, blocuri };
};
export const SABLOANE_ADUNARE_C1: Sablon[] = [
  ad("c1-l07", "U + U, suma ≤ 10", [b("adunare", 15, { max: 10, formaAdunare: "U+U" })]),
  ad("c1-l09", "Perechi cu suma fixă 10", [b("ecuatii", 10, { max: 10, operatii: ["+"], strategieAdunare: "prieteni10" })]),
  ad("c1-l10", "Termen necunoscut, suma ≤ 20", [b("ecuatii", 15, { max: 20, operatii: ["+"] })]),
  ad("c1-l11", "Adunări fără trecere, 0–20", [b("adunare", 15, { max: 20, trecere: "fara" })]),
  ad("c1-l12", "U + U, cu trecere peste 10", [b("adunare", 15, { max: 20, formaAdunare: "U+U", trecere: "cu" })]),
  ad("c1-l14", "Adunări mixte până la 31", [b("adunare", 20, { max: 31 })]),
  ad("c1-l21", "Z + Z, suma ≤ 100", [b("adunare", 15, { formaAdunare: "Z+Z" })]),
  ad("c1-l22", "ZU + U, fără trecere", [b("adunare", 20, { formaAdunare: "ZU+U", trecere: "fara" })]),
  ad("c1-l23", "ZU + Z și ZU + ZU, fără trecere", [b("adunare", 10, { formaAdunare: "ZU+Z", trecere: "fara" }), b("adunare", 10, { formaAdunare: "ZU+ZU", trecere: "fara" })]),
  ad("c1-l24", "Trei termeni; primul și ultimul formează 10", [b("adunare", 15, { max: 20, termeni: 3, strategieAdunare: "grupare10" })]),
  ad("c1-l26", "Termen necunoscut, suma ≤ 100", [b("ecuatii", 20, { max: 100, operatii: ["+"] })]),
  ad("c1-l27", "Completează până la următoarea zece", [b("ecuatii", 20, { max: 100, operatii: ["+"], strategieAdunare: "zeceaUrmatoare" })]),
  ad("c1-l28", "ZU + U și ZU + ZU, cu trecere", [b("adunare", 10, { formaAdunare: "ZU+U", trecere: "cu" }), b("adunare", 10, { formaAdunare: "ZU+ZU", trecere: "cu" })]),
];
export const SABLOANE_CLASA_1: Sablon[] = [
  ...SABLOANE_ADUNARE_C1,
  ad("c1-l32", "Recapitulare adunare și scădere", [b("adunare", 10, { trecere: "fara" }), b("adunare", 10, { trecere: "cu" }), b("scadere", 10), b("ecuatii", 10, { operatii: ["+", "-"] })]),
  { id: "c1-10", titlu: "Adunări și scăderi 0–10", descriere: "Rezultate până la 10.", antet: "Adunări și scăderi până la 10",
    blocuri: [b("adunare", 15, { min: 0, max: 10 }), b("scadere", 15, { min: 0, max: 10 })] },
  { id: "c1-pana10", titlu: "Prietenii lui 10 și numărul lipsă", descriere: "4 + □ = 10, □ − 3 = 5 (0–10).", antet: "Numărul care lipsește (0–10)",
    blocuri: [b("ecuatii", 20, { min: 0, max: 10, operatii: ["+", "-"] })] },
  { id: "c1-20f", titlu: "0–20 fără trecere peste ordin", descriere: "13 + 4, 17 − 5.", antet: "Adunări și scăderi 0–20, fără trecere",
    blocuri: [b("adunare", 15, { min: 0, max: 20, trecere: "fara" }), b("scadere", 15, { min: 0, max: 20, trecere: "fara" })] },
  { id: "c1-20c", titlu: "0–20 cu trecere peste 10", descriere: "8 + 5, 13 − 6 (prin 10).", antet: "Adunări și scăderi 0–20, cu trecere peste 10",
    // termeni de o cifră (8 + 5), descăzut 10–18 (13 − 6): exact „peste 10”, nu 16 + 4
    blocuri: [b("adunare", 15, { min: 2, max: 9, rezultatInInterval: false, trecere: "cu" }), b("scadere", 15, { min: 0, max: 18, trecere: "cu" })] },
  { id: "c1-31", titlu: "0–31 (recapitulare)", descriere: "Fără și cu trecere peste ordin.", antet: "Adunări și scăderi până la 31", amesteca: true,
    blocuri: [b("adunare", 15, { min: 0, max: 31 }), b("scadere", 15, { min: 0, max: 31 })] },
  { id: "c1-zeci", titlu: "Zeci întregi: ZU ± Z", descriere: "43 + 20, 78 − 30 (rezultat ≤ 100).", antet: "Adunăm și scădem zeci",
    blocuri: [b("mental", 20, { min: 1, max: 100, rezultatInInterval: true, variante: ["rotunde"] })] },
  { id: "c1-100f", titlu: "0–100 fără trecere peste ordin", descriere: "ZU ± U, ZU ± ZU.", antet: "Adunări și scăderi 0–100, fără trecere",
    blocuri: [b("adunare", 20, { min: 0, max: 100, trecere: "fara" }), b("scadere", 20, { min: 0, max: 100, trecere: "fara" })] },
  { id: "c1-100c", titlu: "0–100 cu trecere peste ordin", descriere: "37 + 5, 42 − 7, 38 + 25.", antet: "Adunări și scăderi 0–100, cu trecere",
    blocuri: [b("adunare", 20, { min: 0, max: 100, trecere: "cu" }), b("scadere", 20, { min: 0, max: 100, trecere: "cu" })] },
  { id: "c1-ecuatii", titlu: "Numărul necunoscut 0–100", descriere: "□ + 25 = 68, 54 − □ = 21.", antet: "Aflarea numărului necunoscut",
    blocuri: [b("ecuatii", 20, { min: 0, max: 100, operatii: ["+", "-"] })] },
  { id: "c1-mixt", titlu: "Evaluare mixtă · clasa I", descriere: "Toate concentrele, amestecate.", antet: "Fișă de evaluare · calcul", amesteca: true,
    blocuri: [b("adunare", 10, { min: 2, max: 9, rezultatInInterval: false, trecere: "cu" }), b("scadere", 10, { min: 0, max: 100, trecere: "fara" }), b("adunare", 10, { min: 0, max: 100, trecere: "cu" }), b("ecuatii", 10, { min: 0, max: 20, operatii: ["+", "-"] })] },
];

export const SABLOANE: Partial<Record<number, Sablon[]>> = { 1: SABLOANE_CLASA_1 };
