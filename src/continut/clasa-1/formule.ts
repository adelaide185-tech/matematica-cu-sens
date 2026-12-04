import type { GrupFormule } from "@/domeniu/formule";

/** Formule și reguli — clasa I (cartonașul de buzunar, tipăribil). */
export const FORMULE_CLASA_1: GrupFormule[] = [
  {
    capitol: "c1-cap0",
    titlu: "Numerele până la 31",
    formule: [
      { f: "10 unități = 1 zece", ex: "14 = 1 zece și 4 unități" },
      { f: "Ultimul număr spus = câte obiecte sunt" },
      { f: "predecesor = cu 1 mai mic; succesor = cu 1 mai mare", ex: "vecinii lui 20: 19 și 21" },
      { f: "Comparăm întâi zecile, apoi unitățile", ex: "27 > 24; 9 < 13" },
      { f: "Pare: 0, 2, 4, 6, 8 la final; impare: 1, 3, 5, 7, 9" },
      { f: "Finger Math: mâna dreaptă = unități (degetul mare = 5)", ex: "7 = mare + 2 degete" },
    ],
  },
  {
    capitol: "c1-cap1",
    titlu: "Adunarea și scăderea 0–31",
    formule: [
      { f: "termen + termen = sumă", ex: "4 + 3 = 7" },
      { f: "descăzut − scăzător = diferență", ex: "9 − 4 = 5" },
      { f: "Prietenii lui 10", ex: "1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5" },
      { f: "Adunarea peste 10: întâi până la 10, apoi restul", ex: "8 + 5 = 8 + 2 + 3 = 13" },
      { f: "Scăderea peste 10: întâi coborâm la 10", ex: "13 − 5 = 13 − 3 − 2 = 8" },
      { f: "Numărul necunoscut: operația inversă", ex: "5 + ? = 8 → 8 − 5 = 3" },
    ],
  },
  {
    capitol: "c1-cap2",
    titlu: "Numerele până la 100",
    formule: [
      { f: "10 zeci = 1 sută (100)" },
      { f: "număr = zeci + unități", ex: "47 = 40 + 7" },
      { f: "Din 2 în 2, din 5 în 5, din 10 în 10", ex: "5, 10, 15, 20 · 10, 20, 30" },
      { f: "Finger Math: stânga = zeci (mare = 50), dreapta = unități (mare = 5)", ex: "37 = stânga 3 degete, dreapta mare + 2" },
    ],
  },
  {
    capitol: "c1-cap3",
    titlu: "Calcul 0–100 fără trecere",
    formule: [
      { f: "Zeci cu zeci", ex: "30 + 20 = 50" },
      { f: "Zeci cu zeci, unități cu unități", ex: "34 + 25 = 59 · 78 − 32 = 46" },
      { f: "Ordinea termenilor nu schimbă suma", ex: "3 + 5 = 5 + 3" },
      { f: "Grupăm prietenii lui 10", ex: "7 + 6 + 3 = 10 + 6 = 16" },
      { f: "Proba adunării: scădere; proba scăderii: adunare", ex: "58 − 23 = 35 → 35 + 23 = 58" },
    ],
  },
  {
    capitol: "c1-cap4",
    titlu: "Calcul 0–100 cu trecere",
    formule: [
      { f: "Până la zecea următoare", ex: "46 + 4 = 50" },
      { f: "Adunare prin zecea următoare", ex: "37 + 5 = 37 + 3 + 2 = 42" },
      { f: "Scădere prin zecea dinainte", ex: "42 − 7 = 42 − 2 − 5 = 35" },
      { f: "Adunare repetată", ex: "3 + 3 + 3 + 3 = 12" },
      { f: "Dublul: n + n; jumătatea: două părți egale", ex: "dublul lui 6: 6 + 6 = 12" },
    ],
  },
  {
    capitol: "c1-cap5",
    titlu: "Probleme",
    formule: [
      { f: "Ce știu? → Ce caut? → Ce operație? → Răspuns cu propoziție" },
      { f: "Lipsește întregul → adunare; lipsește o parte → scădere" },
      { f: "„cu … mai mult” → +; „cu … mai puțin” → −" },
    ],
  },
  {
    capitol: "c1-cap6",
    titlu: "Orientare și geometrie",
    formule: [
      { f: "stânga, dreapta, între, sus, jos; interior, exterior, frontieră" },
      { f: "Linii: dreaptă, curbă, frântă; deschise sau închise" },
      { f: "Triunghi: 3 laturi · Pătrat: 4 laturi egale · Dreptunghi: 2 lungi, 2 scurte · Cerc: fără colțuri" },
      { f: "Corpuri: cub (6 fețe pătrate), sferă, cilindru, con" },
    ],
  },
  {
    capitol: "c1-cap7",
    titlu: "Măsurări, timp și bani",
    formule: [
      { f: "Lungimea: centimetrul (cm), metrul (m); 1 m = 100 cm" },
      { f: "Capacitatea: litrul (l) · Masa: kilogramul (kg)" },
      { f: "1 săptămână = 7 zile · 1 an = 12 luni · 4 anotimpuri" },
      { f: "Ceasul: limba mică = ora; limba mare la 12 = fix, la 6 = și jumătate" },
      { f: "1 leu = 100 de bani; bancnote de 1, 5, 10, 50, 100 de lei" },
    ],
  },
  {
    capitol: "c1-cap8",
    titlu: "Organizarea datelor",
    formule: [
      { f: "Sortăm după o regulă, numărăm, scriem în tabel" },
      { f: "Pictograma: un simbol = un obiect" },
    ],
  },
];
