import type { LectieTeorie } from "@/domeniu/teorie";
import { MAT_CALCUL_100 } from "./cap3";

/** Cap. 4 · Adunarea și scăderea 0–100, cu trecere peste ordin */
export const CAP4: LectieTeorie[] = [
  {
    lectie: "c1-l27",
    rezumat: "Cât îi lipsește unui număr până la **zecea următoare**? 46 + 4 = 50. Este cheia calculului cu trecere peste ordin.",
    obiective: ["să afli cât lipsește până la zecea următoare", "să descompui un număr ca să ajungi la o zece întreagă", "să folosești strategia „prin 10”"],
    descopera: {
      text: ["Un autobuz are 50 de locuri. Sunt ocupate 46. Câte locuri libere mai sunt? Ne uităm la unități: 6 și 4 sunt prieteni, deci 46 + 4 = 50."],
      vizual: { m: { tip: "axa", de: 40, pana: 50, pas: 1, marcaj: 46 }, legenda: "46 + 4 = 50" },
    },
    sectiuni: [
      {
        titlu: "1. Prietenii lui 10, din nou",
        text: ["Ne uităm doar la cifra unităților și găsim prietenul ei: 37 + 3 = 40, 52 + 8 = 60, 81 + 9 = 90."],
        regula: "Până la zecea următoare: prietenul cifrei unităților.",
      },
      {
        titlu: "2. Descompunem ca să ajungem la zece",
        text: ["Pentru 46 + 7 desfacem 7 în 4 și 3: 46 + 4 = 50, apoi 50 + 3 = 53."],
        pasi: ["Cât lipsește până la zecea următoare?", "Desparte al doilea număr.", "Ajungi la zecea întreagă.", "Adaugă restul."],
      },
    ],
    exemple: [
      { enunt: "68 + ? = 70", pasi: ["Unitățile: 8 și 2 fac 10."], raspuns: "2" },
      { enunt: "57 + 6 = ?", pasi: ["57 + 3 = 60", "6 = 3 + 3", "60 + 3 = 63"], raspuns: "63" },
    ],
    deRetinut: ["Prietenul unităților ne duce la zecea următoare.", "57 + 6 = 57 + 3 + 3 = 63."],
    greseli: [{ greseala: "Pentru 46 până la 50 spune 14.", sfat: "Lucrăm doar cu unitățile: 6 până la 10 înseamnă 4." }],
    jocAcasa: [{ titlu: "Rotunjim banii", materiale: "bani de jucărie", cum: "Copilul are 36 de lei. Câți lei îi trebuie ca să aibă 40? Dar 70 dacă are 63?" }],
    profesori: {
      cumPredam: [
        "**Concret:** completăm o zece de bețișoare până se poate lega mănunchiul.",
        "**Desen:** salturi pe axă: întâi până la zecea întreagă, apoi mai departe.",
        "**Simbol:** 46 + 7 = 46 + 4 + 3 = 53.",
        "Este pasul care lipsește cel mai des: exersați zilnic „până la zecea următoare” înainte de adunarea cu trecere.",
      ],
      intrebari: ["Ce prieten are cifra 7?", "Cum ajungi de la 83 la 90?"],
      verificare: ["Copilul răspunde oral la 10 întrebări „cât lipsește până la …?”."],
      diferentiere: ["**Sprijin:** axa desenată.", "**Extindere:** cât lipsește până la 100 (64 + 36 = 100)."],
      materiale: MAT_CALCUL_100,
    },
  },
  {
    lectie: "c1-l28",
    rezumat: "La adunarea cu trecere peste ordin (37 + 5) trecem **prin zecea următoare**: 37 + 3 + 2 = 42.",
    obiective: ["să aduni ZU + U cu trecere peste ordin", "să aduni ZU + ZU cu trecere", "să faci 10 unități = 1 zece"],
    descopera: {
      text: ["Ai 37 de bețișoare: 3 mănunchiuri și 7 libere. Mai primești 5. Libere sunt acum 12: legăm 10 într-un mănunchi nou. Ai 4 mănunchiuri și 2 libere: 42."],
      vizual: { m: { tip: "numaratoare", tinta: 42, text: "" }, legenda: "37 + 5 = 42" },
    },
    sectiuni: [
      {
        titlu: "1. Prin zecea următoare",
        text: ["37 + 5: până la 40 lipsesc 3. Desfacem 5 = 3 + 2. Deci 37 + 3 = 40 și 40 + 2 = 42."],
        regula: "Întâi până la zecea următoare, apoi restul.",
      },
      {
        titlu: "2. ZU + ZU",
        text: ["38 + 25: adunăm întâi zecile, 38 + 20 = 58; apoi unitățile prin 60: 58 + 2 = 60 și 60 + 3 = 63."],
        pasi: ["Adună zecile celui de-al doilea număr.", "Adună unitățile prin zecea următoare."],
      },
      {
        titlu: "3. În coloană (scris)",
        text: ["Scriem unitățile sub unități și zecile sub zeci. 7 + 5 = 12: scriem 2 și „ținem minte” 1 zece, pe care o adunăm la zeci."],
      },
    ],
    exemple: [
      { enunt: "48 + 6 = ?", pasi: ["48 + 2 = 50", "6 = 2 + 4", "50 + 4 = 54"], raspuns: "54" },
      { enunt: "29 + 34 = ?", pasi: ["29 + 30 = 59", "59 + 1 = 60", "60 + 3 = 63"], raspuns: "63" },
    ],
    deRetinut: ["10 unități se transformă într-o zece.", "Prin zecea următoare.", "În coloană: „ținem minte” zecea."],
    greseli: [{ greseala: "Scrie 37 + 5 = 312.", sfat: "Unitățile 12 = 1 zece și 2 unități: zecea se adaugă la zeci, nu se scrie alături." }],
    jocAcasa: [{ titlu: "Schimbul la bancă", materiale: "bani de jucărie: 10 lei și 1 leu", cum: "Când copilul are 10 monede de 1 leu, le schimbă pe o bancnotă de 10. Adunați sume și faceți schimburile." }],
    profesori: {
      cumPredam: [
        "**Concret:** bețișoare: la 10 libere se leagă un mănunchi nou (schimb).",
        "**Desen:** numărătoarea: 10 bile pe U se înlocuiesc cu 1 bilă pe Z.",
        "**Simbol:** strategia prin 10 (orizontal), apoi coloana (scris).",
        "Standardele de evaluare: 0–100 cu trecere = nivel consolidat. Nu grăbiți calculul în coloană înainte ca strategia mintală să fie sigură.",
      ],
      intrebari: ["Când trecem peste ordin?", "De ce legăm 10 bețișoare?", "Ce strategie alegi la 19 + 26?"],
      verificare: ["Copilul explică un calcul cu bețișoare și rezolvă 8 în scris."],
      diferentiere: ["**Sprijin:** ZU + U cu material.", "**Extindere:** trei termeni cu trecere (28 + 15 + 7)."],
      materiale: MAT_CALCUL_100,
    },
  },
  {
    lectie: "c1-l29",
    rezumat: "La scăderea cu trecere peste ordin (42 − 7) coborâm **prin zecea dinainte**: 42 − 2 − 5 = 35.",
    obiective: ["să scazi ZU − U cu trecere peste ordin", "să scazi ZU − ZU cu trecere", "să desfaci o zece în 10 unități"],
    descopera: {
      text: ["Ai 42 de nasturi: 4 cutii și 2 libere. Trebuie să dai 7. Dai cele 2 libere, apoi desfaci o cutie și mai dai 5. Îți rămân 3 cutii și 5 nasturi: 35."],
      vizual: { m: { tip: "numaratoare", tinta: 35, text: "" }, legenda: "42 − 7 = 35" },
    },
    sectiuni: [
      {
        titlu: "1. Prin zecea dinainte",
        text: ["42 − 7: coborâm întâi la 40 (scădem 2), apoi scădem restul de 5: 40 − 5 = 35."],
        regula: "Întâi până la zecea dinainte, apoi restul.",
      },
      {
        titlu: "2. ZU − ZU",
        text: ["63 − 28: scădem întâi zecile, 63 − 20 = 43; apoi unitățile prin 40: 43 − 3 = 40 și 40 − 5 = 35. Proba: 35 + 28 = 63."],
      },
      {
        titlu: "3. În coloană (scris)",
        text: ["Când cifra de sus a unităților e mai mică, „împrumutăm” o zece: 2 devine 12, iar la zeci rămâne cu 1 mai puțin."],
      },
    ],
    exemple: [
      { enunt: "51 − 6 = ?", pasi: ["51 − 1 = 50", "6 = 1 + 5", "50 − 5 = 45"], raspuns: "45" },
      { enunt: "70 − 24 = ?", pasi: ["70 − 20 = 50", "50 − 4 = 46"], raspuns: "46" },
    ],
    deRetinut: ["O zece se poate desface în 10 unități.", "Prin zecea dinainte.", "Proba: adunare."],
    greseli: [{ greseala: "La 42 − 7 face 7 − 2 = 5 și scrie 45.", sfat: "Nu putem lua 7 din 2: desfacem o zece. Arătați cu bețișoare." }],
    jocAcasa: [{ titlu: "Restul la casă", materiale: "bani de jucărie", cum: "Copilul plătește cu bani mai mulți și primește rest: are 50 de lei, cumpără ceva de 36 de lei; cât rest primește?" }],
    profesori: {
      cumPredam: [
        "**Concret:** desfacerea unui mănunchi de 10 (schimbul invers la bancă).",
        "**Desen:** numărătoarea: o bilă de pe Z se schimbă în 10 bile pe U.",
        "**Simbol:** strategia prin zecea dinainte, apoi coloana cu „împrumut”.",
      ],
      intrebari: ["Când trebuie să desfaci o zece?", "Cum verifici 63 − 28 = 35?"],
      verificare: ["Copilul rezolvă 6 scăderi cu trecere și face proba la fiecare."],
      diferentiere: ["**Sprijin:** ZU − U cu material.", "**Extindere:** 100 − 37, prin 70."],
      materiale: MAT_CALCUL_100,
    },
  },
  {
    lectie: "c1-l30",
    rezumat: "Când adunăm de mai multe ori același număr facem **adunări repetate**: 3 + 3 + 3 + 3 = 12.",
    obiective: ["să recunoști grupe egale", "să calculezi adunări repetate numărând cu pas", "să faci scăderi repetate până la 0"],
    descopera: {
      text: ["Sunt 4 farfurii și pe fiecare câte 3 prăjituri. Câte prăjituri sunt? Numărăm din 3 în 3: 3, 6, 9, 12. Scriem 3 + 3 + 3 + 3 = 12."],
      vizual: { m: { tip: "grupe", grupe: 4, cate: 3, simbol: "🍪" }, legenda: "4 grupe a câte 3" },
    },
    sectiuni: [
      {
        titlu: "1. Grupe egale",
        text: ["Grupele sunt egale când au același număr de obiecte. Numărăm grupele și câte obiecte are fiecare."],
        regula: "Adunare repetată = același termen adunat de mai multe ori.",
      },
      {
        titlu: "2. Scăderi repetate",
        text: ["Avem 10 bomboane și dăm câte 2 fiecărui copil: 10, 8, 6, 4, 2, 0. Am scăzut 2 de 5 ori: 5 copii au primit."],
      },
    ],
    exemple: [
      { enunt: "5 + 5 + 5 = ?", pasi: ["Din 5 în 5: 5, 10, 15."], raspuns: "15" },
      { enunt: "Din 12 scazi câte 4 până la 0. De câte ori?", pasi: ["12 − 4 = 8", "8 − 4 = 4", "4 − 4 = 0"], raspuns: "de 3 ori" },
    ],
    deRetinut: ["Grupe egale → adunare repetată.", "Numărăm cu pas: din 2 în 2, din 5 în 5, din 10 în 10."],
    greseli: [{ greseala: "Numără grupele în loc de obiecte: 4 farfurii → 4 prăjituri.", sfat: "Întrebați două lucruri: câte grupe? câte în fiecare?" }],
    jocAcasa: [{ titlu: "Masa în familie", materiale: "tacâmuri", cum: "Fiecare persoană primește 3 tacâmuri. Câte tacâmuri trebuie pentru 4 persoane? Copilul pune și numără din 3 în 3." }],
    profesori: {
      cumPredam: [
        "**Concret:** farfurii cu obiecte, perechi de pantofi, roți de mașini.",
        "**Desen:** grupe încercuite; salturi egale pe axă.",
        "**Simbol:** adunarea repetată (fără semnul ×, care vine în clasa a II-a).",
        "Programa clasei I: C.S. 1.5 — adunări/scăderi repetate prin numărare și reprezentări.",
      ],
      intrebari: ["Sunt grupele egale?", "Cum numeri mai repede?"],
      verificare: ["Copilul desenează și calculează 3 adunări repetate."],
      diferentiere: ["**Sprijin:** grupe de câte 2 și 5.", "**Extindere:** „Câte roți au 6 biciclete?”."],
      materiale: ["farfurii de jucărie", "obiecte mărunte", "axa numerelor", ...MAT_CALCUL_100.slice(3)],
    },
  },
  {
    lectie: "c1-l31",
    rezumat: "**Dublul** unui număr înseamnă de două ori numărul (dublul lui 6 este 12). **Jumătatea** înseamnă împărțit în două părți egale (jumătatea lui 12 este 6).",
    obiective: ["să afli dublul unui număr", "să afli jumătatea unui număr par", "să legi dublul de dublurile din adunare"],
    descopera: {
      text: ["Fluturele are aripi la fel în ambele părți. Dacă pe o aripă sunt 4 buline, pe tot fluturele sunt 4 + 4 = 8: dublul lui 4. Dacă fluturele are 8 buline, pe o aripă sunt 4: jumătatea lui 8."],
      vizual: { m: { tip: "perechi", n: 8, simbol: "🐞" }, legenda: "8 = 4 + 4" },
    },
    sectiuni: [
      {
        titlu: "1. Dublul",
        text: ["Dublul se află adunând numărul cu el însuși: dublul lui 7 este 7 + 7 = 14. Dublul lui 30 este 30 + 30 = 60."],
        regula: "Dublul = numărul + același număr.",
      },
      {
        titlu: "2. Jumătatea",
        text: ["Jumătatea: împărțim în două părți egale. Jumătatea lui 10 este 5, pentru că 5 + 5 = 10."],
      },
    ],
    exemple: [
      { enunt: "Dublul lui 9?", pasi: ["9 + 9 = 18"], raspuns: "18" },
      { enunt: "Jumătatea lui 40?", pasi: ["20 + 20 = 40"], raspuns: "20" },
    ],
    deRetinut: ["Dublul: n + n.", "Jumătatea: două părți egale.", "Dublurile ajută la calcul: 6 + 7 = 6 + 6 + 1."],
    greseli: [{ greseala: "Confundă dublul cu „plus 2”.", sfat: "Desenați: dublul înseamnă două grupe la fel de mari." }],
    jocAcasa: [{ titlu: "Oglinda", materiale: "o oglindă mică, cuburi", cum: "Copilul pune cuburi lângă oglindă și numără câte vede în total (dublul)." }],
    profesori: {
      cumPredam: [
        "**Concret:** oglinda, fluturele cu buline, împărțirea corectă între doi copii.",
        "**Desen:** perechi și axe de simetrie desenate.",
        "**Simbol:** n + n; legătura cu dublurile din calculul mintal.",
        "Extindere (Nivel 2): pregătește înmulțirea cu 2 și jumătatea din clasa a II-a.",
      ],
      intrebari: ["Are 7 o jumătate în numere întregi?", "Cum folosești 7 + 7 ca să afli 7 + 8?"],
      verificare: ["Copilul spune dublul și jumătatea pentru 6 numere."],
      diferentiere: ["**Sprijin:** dubluri până la 10 pe degete.", "**Extindere:** dublul lui 25, jumătatea lui 50."],
      materiale: ["oglindă", "cuburi", "imagini simetrice"],
    },
  },
  {
    lectie: "c1-l32",
    rezumat: "Recapitulăm adunarea și scăderea 0–100: fără și cu trecere peste ordin, numărul necunoscut și proba.",
    obiective: ["să alegi strategia potrivită", "să calculezi corect 0–100", "să verifici rezultatele"],
    descopera: {
      text: ["Înainte de orice calcul ne întrebăm: trece peste zece sau nu? 45 + 3 nu trece (5 + 3 = 8). 45 + 7 trece (5 + 7 = 12)."],
    },
    sectiuni: [
      {
        titlu: "1. Harta strategiilor",
        text: ["Fără trecere: zeci cu zeci, unități cu unități. Cu trecere: prin zecea următoare (la adunare) sau prin zecea dinainte (la scădere). Necunoscuta: operația inversă."],
        pasi: ["Trece peste zece?", "Alege strategia.", "Calculează.", "Fă proba."],
      },
    ],
    exemple: [
      { enunt: "64 + 29 = ?", pasi: ["64 + 20 = 84", "84 + 6 = 90", "90 + 3 = 93"], raspuns: "93" },
      { enunt: "81 − 46 = ?", pasi: ["81 − 40 = 41", "41 − 1 = 40", "40 − 5 = 35", "Proba: 35 + 46 = 81"], raspuns: "35" },
    ],
    deRetinut: ["Întâi întrebăm: trece peste zece?", "Proba la final."],
    greseli: [{ greseala: "Aplică „împrumutul” și când nu e nevoie.", sfat: "Comparați întâi cifrele unităților." }],
    jocAcasa: [{ titlu: "Cursa calculelor", materiale: "zaruri, foaie", cum: "Fiecare jucător formează două numere de două cifre cu zarurile și le adună; câștigă cine e mai aproape de 100." }],
    profesori: {
      cumPredam: [
        "**Concret:** stații de lucru: bețișoare, numărătoare, bani.",
        "**Desen:** axa cu salturi și bara (întreg–părți).",
        "**Simbol:** fișe mixte cu justificarea strategiei.",
      ],
      intrebari: ["Cum știi dacă trece peste zece?", "Ce strategie preferi și de ce?"],
      verificare: ["Evaluare pe capitol (aplicație sau hârtie)."],
      diferentiere: ["**Sprijin:** fără trecere + material.", "**Extindere:** probleme cu două operații."],
      materiale: MAT_CALCUL_100,
    },
    recapituleaza: ["c1-l21", "c1-l22", "c1-l23", "c1-l25", "c1-l26", "c1-l27", "c1-l28", "c1-l29"],
  },
];
