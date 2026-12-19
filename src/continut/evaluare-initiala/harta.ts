/**
 * Evaluarea inițială Mate cu Sens: harta abilităților pe clasele I–V (programa MEM), cu itemii pe niveluri.
 *
 * Fiecare abilitate are un cod (ex. „III-C2” = clasa a III-a, Calcul, abilitatea 2) și 2–3 itemi:
 * B = De bază, C = Consolidat, A = Avansat (Standardele naționale de evaluare MEM, 2026).
 * Itemii nu sunt copiați din alte surse: fiecare indică un subiect al motorului și nivelul de generare.
 */
import type { NivelJoc } from "@/antrenament/tipuri";
import type { Clasa } from "@/motor/tipuri";

export type Domeniu = "N" | "C" | "F" | "P" | "G" | "M" | "D";
export type NivelMEM = "B" | "C" | "A";

export const NUME_NIVEL: Record<NivelMEM, string> = { B: "De bază", C: "Consolidat", A: "Avansat" };

export const DOMENII: Record<Domeniu, { nume: string; acasa: string }> = {
  N: { nume: "Numere", acasa: "Citiți împreună numere din jur (prețuri, numere de casă, kilometraj) și comparați-le: care e mai mare și cu cât?" },
  C: { nume: "Calcul", acasa: "5 minute pe zi de calcul mental: jocuri cu zarurile sau cu cărțile de joc, fără grabă, cu explicarea strategiei." },
  F: { nume: "Fracții", acasa: "Împărțiți pizza, ciocolata sau un măr în părți egale și numiți fracția: jumătate, sfert, trei sferturi." },
  P: { nume: "Probleme și raționament", acasa: "Când citiți o problemă, cereți copilului să spună cu cuvintele lui ce știm și ce căutăm, înainte de orice calcul." },
  G: { nume: "Geometrie", acasa: "Căutați forme în casă și pe stradă; desenați și măsurați perimetrul unei cărți sau al unei mese." },
  M: { nume: "Măsurări", acasa: "Implicați copilul la cumpărături și în bucătărie: cântărit, măsurat, ora la care plecăm, restul primit." },
  D: { nume: "Date", acasa: "Faceți împreună un mic tabel sau grafic: vremea din săptămâna asta, gustările preferate ale familiei." },
};

export interface ItemHarta {
  subiect: string;
  nivel: NivelMEM;
  /** nivelul la care generează motorul itemul */
  gen: NivelJoc;
  /** clasa pentru care se generează (implicit, clasa hărții) */
  clasa?: Clasa;
}

export interface Abilitate {
  cod: string;
  domeniu: Domeniu;
  /** denumirea pentru trainer */
  titlu: string;
  /** aceeași abilitate, pe înțelesul părintelui */
  parinte: string;
  itemi: ItemHarta[];
  /** abilitate peste programă: apare în diagramă, dar nu intră în scor */
  bonus?: boolean;
}

export interface HartaClasa {
  clasa: Clasa;
  nume: string;
  /** pentru cine e potrivită harta */
  potrivita: string;
  program: string;
  minute: number;
  abilitati: Abilitate[];
}

const b = (subiect: string, gen: NivelJoc = "usor", clasa?: Clasa): ItemHarta => ({ subiect, nivel: "B", gen, clasa });
const c = (subiect: string, gen: NivelJoc = "mediu", clasa?: Clasa): ItemHarta => ({ subiect, nivel: "C", gen, clasa });
const a = (subiect: string, gen: NivelJoc = "provocare", clasa?: Clasa): ItemHarta => ({ subiect, nivel: "A", gen, clasa });
const ab = (cod: string, domeniu: Domeniu, titlu: string, parinte: string, itemi: ItemHarta[], bonus?: boolean): Abilitate => ({ cod, domeniu, titlu, parinte, itemi, bonus });

export const HARTA_CLASA_1: HartaClasa = {
  clasa: 1,
  nume: "Clasa I",
  potrivita: "copii la finalul clasei I sau în clasa a II-a, semestrul I",
  program: "MEM, OMEN 3418/2013",
  minute: 40,
  abilitati: [
    ab("I-N1", "N", "Formarea, citirea și scrierea numerelor 0–100", "Știe cum se formează un număr din zeci și unități și îl scrie corect.", [b("num.formare"), c("num.descompunere"), a("num.litere")]),
    ab("I-N2", "N", "Compararea și ordonarea numerelor 0–100", "Spune care număr e mai mare și pune numerele în ordine.", [b("num.comparare"), c("num.comparare"), a("num.ordonare")]),
    ab("I-N3", "N", "Numărare din 2 în 2, 5 în 5, 10 în 10; șiruri", "Continuă un șir de numere după o regulă.", [b("num.sir"), c("num.sir")]),
    ab("I-C1", "C", "Adunare și scădere 0–20, fără trecere peste ordin", "Adună și scade până la 20 fără să treacă peste 10.", [b("c1.plus20"), c("c1.minus20"), a("c1.minus20")]),
    ab("I-C2", "C", "Adunare și scădere 0–20, cu trecere peste ordin", "Calculează exerciții de tipul 8 + 5 sau 13 − 6.", [b("c1.plus-peste10"), c("c1.minus-peste10"), a("op.cadru10")]),
    ab("I-C3", "C", "Adunare și scădere 0–100, fără trecere peste ordin", "Adună și scade zeci și unități, fără trecere.", [b("c1.zu-u"), c("c1.zu-zu"), a("c1.zu-zu")]),
    ab("I-C4", "C", "Adunare și scădere 0–100, cu trecere peste ordin", "Calculează exerciții de tipul 47 + 28 sau 63 − 19.", [b("c1.trecere-plus"), c("c1.trecere-minus"), a("c1.trecere-minus")]),
    ab("I-C5", "C", "Adunare repetată; numărul care lipsește", "Folosește adunarea repetată și găsește numărul ascuns.", [b("c1.repetat"), c("c1.termen")]),
    ab("I-P1", "P", "Probleme simple cu o operație", "Rezolvă o problemă scurtă cu adunare sau scădere.", [b("pb.una"), c("pb.una"), a("pb.una")]),
    ab("I-P2", "P", "Limbaj matematic: sumă, diferență, „cu … mai mult/mai puțin”", "Înțelege cuvintele din enunț și verifică dacă o afirmație e adevărată.", [b("pb.af"), c("pb.af")]),
    ab("I-G1", "G", "Orientare spațială", "Se orientează în spațiu: sus/jos, stânga/dreapta, în interior/exterior.", [b("c1.pozitii"), c("c1.pozitii")]),
    ab("I-G2", "G", "Figuri plane și corpuri", "Recunoaște pătratul, triunghiul, cercul, cubul, sfera.", [b("geo.figuri"), c("geo.corpuri")]),
    ab("I-M1", "M", "Lungime și capacitate", "Măsoară lungimi și compară cantități de lichid.", [b("mas.lungime"), c("mas.capacitate")]),
    ab("I-M2", "M", "Timp: zile, luni, ceasul", "Cunoaște zilele săptămânii, lunile și citește ora fixă.", [b("timp.calendar"), c("timp.ceas")]),
    ab("I-M3", "M", "Bani până la 100 lei", "Numără bancnote și monede și plătește o sumă.", [b("bani.numara"), c("bani.plateste")]),
    ab("I-D1", "D", "Sortare și tabele simple", "Citește informații dintr-un tabel sau dintr-o pictogramă.", [b("date.tabel"), c("date.pictograma")]),
  ],
};

export const HARTA_CLASA_2: HartaClasa = {
  clasa: 2,
  nume: "Clasa a II-a",
  potrivita: "copii la finalul clasei a II-a sau în clasa a III-a, semestrul I",
  program: "MEM, OMEN 3418/2013",
  minute: 45,
  abilitati: [
    ab("II-N1", "N", "Formarea, citirea și scrierea numerelor 0–1000", "Știe cum se formează un număr din sute, zeci și unități.", [b("num.formare"), c("num.descompunere"), a("num.litere")]),
    ab("II-N2", "N", "Compararea și ordonarea numerelor 0–1000", "Compară și ordonează numere de trei cifre.", [b("num.comparare"), c("num.ordonare"), a("num.extreme")]),
    ab("II-N3", "N", "Șiruri după o regulă; numere pare și impare", "Descoperă regula unui șir și deosebește numerele pare de cele impare.", [b("num.sir"), c("num.par-impar")]),
    ab("II-C1", "C", "Adunare și scădere 0–1000, fără trecere peste ordin", "Adună și scade numere mari când nu trece peste ordin.", [b("op.adunare", "usor"), c("op.scadere", "usor")]),
    ab("II-C2", "C", "Adunare și scădere 0–1000, cu trecere peste ordin", "Adună și scade cu „împrumut” și „ține minte”.", [b("op.adunare", "mediu"), c("op.scadere", "mediu"), a("op.scadere")]),
    ab("II-C3", "C", "Proba operațiilor; termen necunoscut", "Găsește numărul care lipsește dintr-o operație.", [b("op.termen"), c("op.termen"), a("op.termen")]),
    ab("II-C4", "C", "Înmulțirea ca adunare repetată; tabla înmulțirii", "Înțelege înmulțirea ca grupe egale și știe tabla.", [b("op.grupe"), c("op.tabla"), a("op.comutativ")]),
    ab("II-C5", "C", "Împărțirea în părți egale", "Împarte un număr de obiecte în grupe egale.", [b("op.farfurii"), c("op.impartire"), a("op.impartire")]),
    ab("II-P1", "P", "Probleme cu 1–2 operații", "Rezolvă probleme cu una sau două operații.", [b("pb.una"), c("pb.doua"), a("pb.doua")]),
    ab("II-P2", "P", "Limbaj matematic și modelul în bare", "Înțelege enunțul și îl reprezintă printr-un desen.", [b("pb.af"), c("pb.bare-desen")]),
    ab("II-G1", "G", "Orientare, poziții și linii", "Se orientează pe o imagine și recunoaște punctul, dreapta, segmentul.", [b("c1.pozitii", "mediu", 1), c("geo.linii")]),
    ab("II-G2", "G", "Figuri plane și axa de simetrie", "Recunoaște figurile și axa lor de simetrie.", [b("geo.figuri"), c("geo.simetrie")]),
    ab("II-M1", "M", "Lungime, masă, capacitate", "Măsoară și transformă metri și centimetri.", [b("mas.lungime"), c("mas.transformari")]),
    ab("II-M2", "M", "Timp: ceasul și durate", "Citește ceasul și calculează cât timp a trecut.", [b("timp.ceas"), c("timp.durata")]),
    ab("II-M3", "M", "Bani: lei și bani, restul", "Numără banii și calculează restul.", [b("bani.numara"), c("bani.rest")]),
    ab("II-D1", "D", "Date în tabele și pictograme", "Citește un tabel și o pictogramă.", [b("date.tabel"), c("date.pictograma")]),
    ab("II-F1", "F", "Fracții: jumătate, sfert (extensie Mate cu Sens)", "Recunoaște jumătatea și sfertul. Peste programa clasei a II-a.", [b("fr.parte"), c("fr.din-obiecte")], true),
  ],
};

export const HARTA_CLASA_3: HartaClasa = {
  clasa: 3,
  nume: "Clasa a III-a",
  potrivita: "copii la finalul clasei a III-a sau în clasa a IV-a, semestrul I",
  program: "Matematică III–IV, OMEN 5003/2014",
  minute: 55,
  abilitati: [
    ab("III-N1", "N", "Formarea, citirea, scrierea și descompunerea numerelor 0–10 000", "Lucrează sigur cu numere de patru cifre.", [b("num.formare"), c("num.descompunere"), a("num.litere")]),
    ab("III-N2", "N", "Comparare, ordonare și rotunjire", "Compară, ordonează și rotunjește numere.", [b("num.comparare"), c("num.ordonare"), a("num.rotunjire")]),
    ab("III-N3", "N", "Șiruri cu regulă; cifre romane", "Descoperă regula unui șir și citește cifre romane.", [b("num.sir"), c("num.romane")]),
    ab("III-C1", "C", "Adunare și scădere 0–10 000, fără trecere peste ordin", "Adună și scade numere mari fără trecere.", [b("op.adunare", "usor"), c("op.scadere", "usor")]),
    ab("III-C2", "C", "Adunare și scădere 0–10 000, cu trecere peste ordin", "Adună și scade cu trecere peste ordin.", [b("op.adunare", "mediu"), c("op.scadere", "mediu"), a("op.scadere")]),
    ab("III-C3", "C", "Tabla înmulțirii și a împărțirii; împărțirea cu rest", "Știe tabla înmulțirii și împărțirii.", [b("op.tabla"), c("op.impartire"), a("op.rest", "mediu")]),
    ab("III-C4", "C", "Înmulțirea în concentrul 0–10 000", "Înmulțește cu 10, 100 și cu un număr de o cifră.", [b("op.ori10"), c("op.inmultire"), a("op.inmultire")]),
    ab("III-C5", "C", "Ordinea efectuării operațiilor; număr necunoscut", "Știe în ce ordine se fac operațiile.", [b("op.ordine", "usor"), c("op.ordine"), a("op.termen")]),
    ab("III-F1", "F", "Fracții cu numitor ≤10: citire, scriere, reprezentare", "Recunoaște și scrie fracții din desene.", [b("fr.parte"), c("fr.din-obiecte"), a("fr.parte")]),
    ab("III-F2", "F", "Compararea fracțiilor; fracția dintr-un număr", "Compară fracții și află o fracție dintr-un număr.", [b("fr.comparare"), c("fr.comparare"), a("fr.din-numar", "mediu")]),
    ab("III-P1", "P", "Probleme cu 2–3 operații; metoda figurativă", "Rezolvă probleme cu mai mulți pași, cu desen.", [b("pb.una", "mediu"), c("pb.doua"), a("pb.bare-desen")]),
    ab("III-P2", "P", "Limbaj matematic și raționament", "Judecă dacă o afirmație e adevărată și rezolvă probleme de logică.", [b("pb.af", "mediu"), c("pb.logica")]),
    ab("III-G1", "G", "Linii și unghiuri", "Recunoaște segmentele, dreptele și unghiurile.", [b("geo.linii"), c("geo.unghiuri")]),
    ab("III-G2", "G", "Figuri, corpuri, perimetru", "Recunoaște figurile și calculează perimetrul.", [b("geo.figuri", "mediu"), c("geo.perimetru")]),
    ab("III-M1", "M", "Lungime, masă, capacitate (unități standard)", "Măsoară cu unitățile potrivite.", [b("mas.lungime", "mediu"), c("mas.masa")]),
    ab("III-M2", "M", "Timp: ceasul, calendarul, durate", "Citește ceasul și calendarul.", [b("timp.ceas", "mediu"), c("timp.calendar")]),
    ab("III-M3", "M", "Bani: plata și restul", "Plătește o sumă și calculează restul.", [b("bani.plateste", "mediu"), c("bani.rest")]),
    ab("III-D1", "D", "Tabele și grafice cu bare", "Citește și interpretează tabele și grafice.", [b("date.tabel", "mediu"), c("date.grafic")]),
  ],
};

export const HARTA_CLASA_4: HartaClasa = {
  clasa: 4,
  nume: "Clasa a IV-a",
  potrivita: "copii la finalul clasei a IV-a sau în clasa a V-a, semestrul I",
  program: "Matematică III–IV, OMEN 5003/2014",
  minute: 55,
  abilitati: [
    ab("IV-N1", "N", "Numere 0–1 000 000: clase, formare, citire, scriere", "Lucrează cu numere până la un milion.", [b("num.formare", "mediu"), c("num.descompunere"), a("num.litere")]),
    ab("IV-N2", "N", "Comparare, ordonare, rotunjire", "Compară, ordonează și rotunjește numere mari.", [b("num.comparare", "mediu"), c("num.ordonare", "provocare"), a("num.rotunjire")]),
    ab("IV-N3", "N", "Șiruri și reguli; cifre romane", "Descoperă regula unui șir și lucrează cu cifre romane.", [b("num.sir", "mediu"), c("num.romane")]),
    ab("IV-C1", "C", "Adunare și scădere 0–1 000 000", "Adună și scade numere mari, cu trecere.", [b("op.adunare", "mediu"), c("op.scadere", "mediu"), a("op.scadere")]),
    ab("IV-C2", "C", "Înmulțire cu 10, 100, 1000 și cu numere de 1–2 cifre", "Înmulțește în coloană.", [b("op.ori10", "mediu"), c("op.inmultire"), a("op.inmultire")]),
    ab("IV-C3", "C", "Împărțire, cu rest; proba", "Împarte, inclusiv cu rest.", [b("op.impartire"), c("op.rest"), a("op.rest")]),
    ab("IV-C4", "C", "Ordinea operațiilor, paranteze", "Calculează exerciții cu mai multe operații și paranteze.", [b("op.ordine", "usor"), c("op.ordine"), a("op.ordine")]),
    ab("IV-C5", "C", "Aflarea numărului necunoscut", "Găsește numărul necunoscut prin mers invers.", [b("op.termen", "mediu"), c("op.termen", "provocare")]),
    ab("IV-F1", "F", "Fracții: reprezentare, comparare, ordonare", "Reprezintă și compară fracții.", [b("fr.parte", "mediu"), c("fr.comparare"), a("fr.comparare")]),
    ab("IV-F2", "F", "Adunare și scădere de fracții cu același numitor; fracția dintr-un număr", "Adună și scade fracții și află o fracție dintr-un număr.", [b("fr.operatii", "usor"), c("fr.operatii"), a("fr.din-numar")]),
    ab("IV-P1", "P", "Metode aritmetice de rezolvare", "Rezolvă probleme cu mai mulți pași, cu modelul în bare.", [b("pb.doua", "mediu"), c("pb.bare-desen"), a("pb.doua")]),
    ab("IV-P2", "P", "Probleme de logică și raționament", "Gândește logic în probleme nestandard.", [b("pb.logica"), c("pb.logica", "provocare")]),
    ab("IV-G1", "G", "Unghiuri, paralele, perpendiculare, simetrie", "Recunoaște unghiurile și simetria.", [b("geo.unghiuri", "mediu"), c("geo.simetrie")]),
    ab("IV-G2", "G", "Perimetru și arie", "Calculează perimetrul și aria.", [b("geo.perimetru", "mediu"), c("geo.arie")]),
    ab("IV-M1", "M", "Multipli și submultipli; transformări", "Transformă unitățile de măsură.", [b("mas.transformari", "mediu"), c("mas.transformari", "provocare")]),
    ab("IV-M2", "M", "Timp: durate și calendar", "Calculează durate și lucrează cu calendarul.", [b("timp.durata", "mediu"), c("timp.calendar", "provocare")]),
    ab("IV-M3", "M", "Bani: calcule și rest", "Face calcule cu bani.", [b("bani.rest", "mediu"), c("bani.plateste", "provocare")]),
    ab("IV-D1", "D", "Tabele și grafice: construire și interpretare", "Interpretează tabele și grafice cu bare.", [b("date.tabel", "provocare"), c("date.grafic", "provocare")]),
  ],
};

export const HARTA_CLASA_5: HartaClasa = {
  clasa: 5,
  nume: "Clasa a V-a",
  potrivita: "copii în clasa a V-a (reevaluare) sau la finalul clasei a V-a",
  program: "Matematică V–VIII, 2017",
  minute: 50,
  abilitati: [
    ab("V-N1", "N", "Scriere, comparare, estimare și rotunjire", "Compară și aproximează numere naturale.", [b("num.comparare", "mediu"), c("num.ordonare", "provocare"), a("num.rotunjire")]),
    ab("V-N2", "N", "Puteri, pătrate perfecte", "Calculează și compară puteri.", [b("v.puteri", "usor"), c("v.puteri"), a("v.puteri")]),
    ab("V-N3", "N", "Divizibilitate, numere prime", "Aplică criteriile de divizibilitate.", [b("v.divizibilitate", "usor"), c("v.divizibilitate"), a("v.prime", "mediu")]),
    ab("V-C1", "C", "Ordinea operațiilor; factorul comun", "Calculează corect exerciții lungi, cu paranteze.", [b("v.ordine", "usor"), c("v.ordine"), a("v.factor-comun", "mediu")]),
    ab("V-F1", "F", "Fracții ordinare: echivalență, comparare", "Amplifică, simplifică și compară fracții.", [b("v.fr-echivalente", "usor"), c("v.fr-comparare"), a("v.fr-echivalente")]),
    ab("V-F2", "F", "Operații cu fracții; fracții și procente dintr-un număr", "Calculează cu fracții și află o parte dintr-un număr.", [b("v.fr-operatii", "usor"), c("v.fr-operatii"), a("fr.din-numar")]),
    ab("V-F3", "F", "Fracții zecimale: transformare, comparare, aproximare", "Lucrează cu numere cu virgulă.", [b("v.zecimale", "usor"), c("v.zecimale"), a("v.zecimale")]),
    ab("V-F4", "F", "Operații cu fracții zecimale", "Calculează cu numere cu virgulă.", [b("v.zecimale-op", "usor"), c("v.zecimale-op"), a("v.zecimale-op")]),
    ab("V-P1", "P", "Metode aritmetice de rezolvare", "Rezolvă probleme prin reducere la unitate, figurativ, mers invers.", [b("v.unitate", "mediu"), c("v.metode"), a("v.metode")]),
    ab("V-G1", "G", "Segmente și unghiuri", "Calculează cu segmente și unghiuri.", [b("v.segmente", "mediu"), c("v.unghiuri")]),
    ab("V-G2", "G", "Perimetru, arie, volum", "Calculează arii și volume.", [b("v.arie-volum", "usor"), c("v.arie-volum")]),
    ab("V-M1", "M", "Transformări de unități de măsură", "Transformă unitățile de măsură.", [b("mas.transformari", "mediu"), c("mas.transformari", "provocare")]),
    ab("V-D1", "D", "Tabele și grafice", "Interpretează date din tabele și grafice.", [b("date.tabel", "mediu"), c("date.grafic")]),
  ],
};

export const HARTI: Record<Clasa, HartaClasa> = { 1: HARTA_CLASA_1, 2: HARTA_CLASA_2, 3: HARTA_CLASA_3, 4: HARTA_CLASA_4, 5: HARTA_CLASA_5 };

export function hartaClasa(clasa: number): HartaClasa | undefined {
  return HARTI[clasa as Clasa];
}

/** Ce hartă recomandăm după clasa și luna în care e copilul (testul se dă pe clasa încheiată). */
export function hartaRecomandata(clasaCopil: number, luna: number): Clasa {
  // septembrie–ianuarie: harta clasei anterioare; februarie–august: harta clasei curente
  const semestrulI = luna >= 9 || luna === 1;
  const c = semestrulI ? clasaCopil - 1 : clasaCopil;
  return Math.min(5, Math.max(1, c)) as Clasa;
}
