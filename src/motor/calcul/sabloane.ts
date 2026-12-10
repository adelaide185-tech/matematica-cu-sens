/**
 * Șabloane rapide pentru generatorul de calcul, pe concentrele programei.
 * Numărul de exerciții e ales ca intervalul să permită exerciții diferite
 * (la 0–10 există doar câteva zeci de adunări distincte; la 200 s-ar repeta majoritatea).
 */
import { blocImplicit } from "./config";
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

const sc = (id: string, titlu: string, blocuri: Bloc[]): Sablon => ({id, titlu, antet:titlu, descriere:titlu, blocuri});
export const SABLOANE_SCADERE_C1: Sablon[] = [
  sc("c1-l08-sc", "L08 · Scăderea până la 10", [b("scadere",15,{max:10})]),
  sc("c1-l11-sc", "L11 · Fără trecere 0–20", [b("scadere",15,{max:20,trecere:"fara"})]),
  sc("c1-l13-sc", "L13 · Coborâm peste 10", [b("scadere",15,{max:18,trecere:"cu"})]),
  sc("c1-l14-sc", "L14 · Scăderi până la 31", [b("scadere",20,{max:31})]),
  sc("c1-l21-sc", "L21 · Zeci întregi", [b("scadere",15,{formaScadere:"Z-Z"})]),
  sc("c1-l22-sc", "L22 · ZU − U fără trecere", [b("scadere",20,{formaScadere:"ZU-U",trecere:"fara"})]),
  sc("c1-l23-sc", "L23 · ZU − Z și ZU − ZU", [b("scadere",10,{formaScadere:"ZU-Z",trecere:"fara"}),b("scadere",10,{formaScadere:"ZU-ZU",trecere:"fara"})]),
  sc("c1-l26-sc", "L26 · Numărul necunoscut", [b("ecuatii",20,{operatii:["-"]})]),
  sc("c1-l29-sc", "L29 · Scădere cu trecere", [b("scadere",10,{formaScadere:"ZU-U",trecere:"cu"}),b("scadere",10,{formaScadere:"ZU-ZU",trecere:"cu"})]),
  sc("c1-l32-sc", "L32 · Recapitulare scădere", [b("scadere",10,{trecere:"fara"}),b("scadere",10,{trecere:"cu"})]),
  ...[1000,10000,1000000].map(max=>sc("c1-sc-av-"+max,"Avansat · Scădere până la "+max,[b("scadere",20,{max,trecere:"cu",coloana:true})])),
];
export const SABLOANE_CLASA_1: Sablon[] = [
  ...SABLOANE_SCADERE_C1,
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
