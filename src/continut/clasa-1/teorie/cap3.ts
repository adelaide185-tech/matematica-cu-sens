import type { LectieTeorie } from "@/domeniu/teorie";

export const MAT_CALCUL_100 = ["mănunchiuri de 10 bețișoare și bețișoare libere", "numărătoarea cu bile (Z și U)", "bani de jucărie: 10 lei și 1 leu", "careul 1–100", "axa numerelor 0–100"];

/** Cap. 3 · Adunarea și scăderea 0–100, fără trecere peste ordin */
export const CAP3: LectieTeorie[] = [
  {
    lectie: "c1-l21",
    rezumat: "Zecile întregi se adună și se scad ca numerele mici: 3 zeci + 2 zeci = 5 zeci, adică 30 + 20 = 50.",
    obiective: ["să aduni și să scazi zeci întregi", "să folosești calculele până la 10", "să afli zeci care lipsesc"],
    descopera: {
      text: ["Ai 3 bancnote de 10 lei și primești încă 2. Ai 5 bancnote de 10 lei: 50 de lei. La fel cum 3 + 2 = 5, avem 30 + 20 = 50."],
      vizual: { m: { tip: "numaratoare", tinta: 50, text: "" }, legenda: "30 + 20 = 50" },
    },
    sectiuni: [
      {
        titlu: "1. Gândim în zeci",
        text: ["Ne imaginăm că zecile sunt obiecte: 7 zeci − 4 zeci = 3 zeci, adică 70 − 40 = 30."],
        regula: "Calculăm cu cifrele zecilor, apoi adăugăm 0.",
      },
      {
        titlu: "2. Până la 100",
        text: ["Prietenii lui 10 devin prietenii lui 100: 30 + 70 = 100, 60 + 40 = 100."],
      },
    ],
    exemple: [
      { enunt: "40 + 50 = ?", pasi: ["4 + 5 = 9", "9 zeci"], raspuns: "90" },
      { enunt: "80 − 30 = ?", pasi: ["8 − 3 = 5", "5 zeci"], raspuns: "50" },
    ],
    deRetinut: ["Zecile se adună și se scad ca unitățile.", "30 + 70 = 100: prietenii lui 100."],
    greseli: [{ greseala: "Scrie 30 + 20 = 5.", sfat: "Întrebați: „5 ce? 5 zeci!” și scrieți 0 la unități." }],
    jocAcasa: [{ titlu: "Pușculița cu zeci", materiale: "bancnote de 10 lei de jucărie", cum: "Puneți și scoateți bancnote; copilul spune suma după fiecare mutare." }],
    profesori: {
      cumPredam: [
        "**Concret:** mănunchiuri de 10 sau bancnote de 10 lei.",
        "**Desen:** bare de zece.",
        "**Simbol:** analogia 3 + 2 = 5 ⇒ 30 + 20 = 50.",
      ],
      intrebari: ["Ce calcul mic te ajută la 60 − 20?", "Care sunt prietenii lui 100 cu zeci întregi?"],
      verificare: ["Copilul rezolvă 10 calcule cu zeci în cel mult un minut."],
      diferentiere: ["**Sprijin:** bancnote de jucărie.", "**Extindere:** 100 − 30 − 20."],
      materiale: MAT_CALCUL_100,
    },
  },
  {
    lectie: "c1-l22",
    rezumat: "La 43 + 5 sau 68 − 4, zecile rămân pe loc: calculăm doar **unitățile**.",
    obiective: ["să aduni și să scazi un număr de o cifră fără trecere", "să recunoști când nu trecem peste zece", "să calculezi mintal"],
    descopera: {
      text: ["Ai 4 cutii de 10 creioane și 3 creioane libere (43). Mai primești 5 creioane libere: cutiile rămân 4, creioanele libere devin 8. Ai 48."],
      vizual: { m: { tip: "numaratoare", tinta: 48, text: "" }, legenda: "43 + 5 = 48" },
    },
    sectiuni: [
      {
        titlu: "1. Unități cu unități",
        text: ["43 + 5: zecile (4) rămân; unitățile 3 + 5 = 8. Rezultatul: 48. La 68 − 4: 8 − 4 = 4, deci 64."],
        pasi: ["Desparte numărul: zeci | unități.", "Calculează doar unitățile.", "Pune zecile la loc."],
        regula: "Fără trecere: unitățile nu depășesc 9 și nu „împrumută”.",
      },
    ],
    exemple: [
      { enunt: "72 + 6 = ?", pasi: ["2 + 6 = 8", "7 zeci și 8 unități"], raspuns: "78" },
      { enunt: "59 − 7 = ?", pasi: ["9 − 7 = 2", "5 zeci și 2 unități"], raspuns: "52" },
    ],
    deRetinut: ["Zecile rămân pe loc.", "Calculăm unitățile ca până la 10."],
    greseli: [{ greseala: "Adună unitățile la zeci: 43 + 5 = 93.", sfat: "Puneți numărul în tabelul Z | U: 5 se scrie sub unități." }],
    jocAcasa: [{ titlu: "Cumpărături mici", materiale: "bani de jucărie", cum: "Copilul are 46 de lei și cumpără ceva de 3 lei. Câți lei îi rămân? Apoi invers, primește bani." }],
    profesori: {
      cumPredam: [
        "**Concret:** cutii de 10 + obiecte libere; doar cele libere se mișcă.",
        "**Desen:** numărătoarea: bilele se mută doar pe tija U.",
        "**Simbol:** calcul pe orizontală, cu săgeată de la unități la unități.",
      ],
      intrebari: ["De ce zecile nu se schimbă?", "Ce calcul până la 10 ascunde 84 − 3?"],
      verificare: ["Fișă cu 12 calcule ZU ± U; copilul explică unul cu voce tare."],
      diferentiere: ["**Sprijin:** numărătoarea cu bile.", "**Extindere:** număr lipsă: 34 + ? = 39."],
      materiale: MAT_CALCUL_100,
    },
  },
  {
    lectie: "c1-l23",
    rezumat: "Adunăm și scădem numere de două cifre: **zeci cu zeci, unități cu unități** (34 + 25 = 59).",
    obiective: ["să aduni și să scazi ZU ± Z și ZU ± ZU fără trecere", "să calculezi pe ordine", "să faci proba"],
    descopera: {
      text: ["Ana are 34 de abțibilduri: 3 foi de câte 10 și 4 libere. Primește încă 2 foi și 5 libere (25). Foile: 3 + 2 = 5. Libere: 4 + 5 = 9. Are 59."],
      vizual: { m: { tip: "numaratoare", tinta: 59, text: "" }, legenda: "34 + 25 = 59" },
    },
    sectiuni: [
      {
        titlu: "1. Pe ordine",
        text: ["Despărțim fiecare număr în zeci și unități. Adunăm (sau scădem) zecile între ele și unitățile între ele."],
        pasi: ["34 = 30 + 4 și 25 = 20 + 5", "Zecile: 30 + 20 = 50", "Unitățile: 4 + 5 = 9", "50 + 9 = 59"],
        regula: "Zeci cu zeci, unități cu unități.",
      },
      {
        titlu: "2. Scăderea",
        text: ["78 − 32: zecile 70 − 30 = 40, unitățile 8 − 2 = 6. Rezultatul: 46. Proba: 46 + 32 = 78."],
      },
    ],
    exemple: [
      { enunt: "56 + 30 = ?", pasi: ["Zeci: 5 + 3 = 8", "Unitățile rămân 6."], raspuns: "86" },
      { enunt: "97 − 45 = ?", pasi: ["Zeci: 90 − 40 = 50", "Unități: 7 − 5 = 2", "50 + 2 = 52"], raspuns: "52" },
    ],
    deRetinut: ["Zeci cu zeci, unități cu unități.", "La ZU ± Z se schimbă doar zecile.", "Proba scăderii: adunare."],
    greseli: [{ greseala: "Adună toate cifrele: 34 + 25 = 14.", sfat: "Folosiți tabelul Z | U și culori diferite pentru zeci și unități." }],
    jocAcasa: [{ titlu: "Zarurile cu zeci", materiale: "două zaruri de culori diferite", cum: "Zarul roșu dă zecile, zarul albastru unitățile. Formați două numere și adunați-le (dacă unitățile trec de 9, aruncați din nou)." }],
    profesori: {
      cumPredam: [
        "**Concret:** mănunchiuri și bețișoare libere pentru ambii termeni, reunite pe ordine.",
        "**Desen:** tabel Z | U cu doi termeni; numărătoarea.",
        "**Simbol:** calcul descompus, apoi calcul în coloană (scris), cu unitățile sub unități.",
      ],
      intrebari: ["Ce se schimbă la 56 + 30? Dar la 56 + 3?", "Cum faci proba la 78 − 32?"],
      verificare: ["Copilul rezolvă 8 calcule și face proba la două dintre ele."],
      diferentiere: ["**Sprijin:** material concret, doar adunări.", "**Extindere:** necunoscută: 43 + ? = 68."],
      materiale: MAT_CALCUL_100,
    },
  },
  {
    lectie: "c1-l24",
    rezumat: "Ordinea termenilor nu schimbă suma: 3 + 5 = 5 + 3. Putem grupa termenii ca să găsim prietenii lui 10.",
    obiective: ["să știi că suma nu depinde de ordinea termenilor", "să grupezi termenii convenabil", "să aduni trei numere"],
    descopera: {
      text: ["Într-o cutie sunt 3 bile roșii și 5 albastre. Dacă întoarcem cutia, vedem 5 albastre și 3 roșii. Tot 8 bile! 3 + 5 = 5 + 3."],
      vizual: { m: { tip: "cadru10", a: 3, b: 5, operatie: "+" }, legenda: "3 + 5 = 5 + 3 = 8" },
    },
    sectiuni: [
      {
        titlu: "1. Schimbăm ordinea",
        text: ["Putem aduna în orice ordine. Pornim de la numărul mai mare ca să calculăm mai ușor: 2 + 9 = 9 + 2 = 11."],
        regula: "Ordinea termenilor nu schimbă suma (doar la adunare!).",
      },
      {
        titlu: "2. Grupăm prietenii lui 10",
        text: ["7 + 6 + 3: adunăm întâi 7 + 3 = 10, apoi 10 + 6 = 16."],
        pasi: ["Caută doi termeni care fac 10.", "Adună-i întâi pe aceștia.", "Adună termenul rămas."],
      },
    ],
    exemple: [
      { enunt: "4 + 8 + 6 = ?", pasi: ["4 + 6 = 10", "10 + 8 = 18"], raspuns: "18" },
      { enunt: "Ce număr lipsește? 5 + 9 este egal cu 9 + ?", pasi: ["Ordinea nu schimbă suma."], raspuns: "5" },
    ],
    deRetinut: ["La adunare, ordinea termenilor nu contează.", "Grupăm prietenii lui 10.", "La scădere ordinea contează!"],
    greseli: [{ greseala: "Schimbă ordinea la scădere: 3 − 8 = 8 − 3.", sfat: "La scădere luăm din ce avem: nu putem lua 8 din 3." }],
    jocAcasa: [{ titlu: "Trei zaruri", materiale: "trei zaruri", cum: "Copilul aruncă trei zaruri și caută cea mai rapidă ordine de adunare (prietenii lui 10, dublurile)." }],
    profesori: {
      cumPredam: [
        "**Concret:** cutia rotită; trenul de cuburi citit din ambele capete.",
        "**Desen:** bara împărțită în două culori, citită de la stânga și de la dreapta.",
        "**Simbol:** 3 + 5 = 5 + 3; grupări cu paranteze doar ca „arcuri” desenate (fără terminologie).",
      ],
      intrebari: ["Funcționează și la scădere?", "Cum aduni cel mai repede 8 + 7 + 2?"],
      verificare: ["Copilul calculează sume de trei termeni și spune ce termeni a grupat."],
      diferentiere: ["**Sprijin:** cadrul de 10.", "**Extindere:** 25 + 9 + 5 (prietenii unei zeci întregi)."],
      materiale: MAT_CALCUL_100,
    },
  },
  {
    lectie: "c1-l25",
    rezumat: "**Proba** ne arată dacă am calculat corect: proba adunării se face prin scădere, proba scăderii prin adunare.",
    obiective: ["să faci proba adunării", "să faci proba scăderii", "să găsești greșeala dintr-un calcul"],
    descopera: {
      text: ["Matei spune că 35 + 12 = 47. Verificăm: dacă din 47 luăm 12, ar trebui să rămână 35. 47 − 12 = 35. Corect!"],
    },
    sectiuni: [
      {
        titlu: "1. Proba adunării",
        text: ["Din sumă scădem unul dintre termeni. Trebuie să obținem celălalt termen. (Se poate face și prin adunare, schimbând ordinea termenilor.)"],
        regula: "Proba adunării: sumă − termen = celălalt termen.",
      },
      {
        titlu: "2. Proba scăderii",
        text: ["Adunăm diferența cu scăzătorul. Trebuie să obținem descăzutul. Pentru 58 − 23 = 35, proba este 35 + 23 = 58."],
        regula: "Proba scăderii: diferență + scăzător = descăzut.",
      },
    ],
    exemple: [
      { enunt: "Fă proba: 64 − 21 = 43.", pasi: ["43 + 21 = 64", "Am obținut descăzutul."], raspuns: "corect" },
      { enunt: "Luca a scris că 26 + 13 face 49. Este corect?", pasi: ["49 − 13 = 36", "36 nu este 26, deci calculul e greșit.", "26 + 13 = 39"], raspuns: "greșit; corect este 39" },
    ],
    deRetinut: ["Adunarea și scăderea sunt operații inverse.", "Facem proba la fiecare calcul important."],
    greseli: [{ greseala: "Face „proba” repetând același calcul.", sfat: "Proba se face cu operația inversă, ca să vedem calculul din alt unghi." }],
    jocAcasa: [{ titlu: "Detectivul", materiale: "o listă de 5 calcule, unul greșit", cum: "Părintele scrie calcule; copilul face proba la fiecare și găsește calculul greșit." }],
    profesori: {
      cumPredam: [
        "**Concret:** întregul și părțile cu bețișoare: desfacem și refacem.",
        "**Desen:** modelul în bare: aceeași bară citită ca adunare și ca scădere.",
        "**Simbol:** scrierea probei sub calcul.",
      ],
      intrebari: ["De ce proba folosește operația inversă?", "Ce arată proba când calculul e greșit?"],
      verificare: ["Copilul găsește 2 calcule greșite din 6 prin probă."],
      diferentiere: ["**Sprijin:** calcule până la 20.", "**Extindere:** copiii scriu ei calcule greșite pentru colegi."],
      materiale: MAT_CALCUL_100,
    },
  },
  {
    lectie: "c1-l26",
    rezumat: "Aflăm numărul necunoscut în calcule până la 100, cu balanța și cu operația inversă.",
    obiective: ["să afli un termen necunoscut până la 100", "să afli descăzutul sau scăzătorul", "să verifici cu proba"],
    descopera: {
      text: ["O carte are 58 de pagini. Ioana a citit 30. Câte mai are de citit? 30 + ? = 58, deci 58 − 30 = 28."],
      vizual: { m: { tip: "bara", parti: [{ eticheta: "citite", valoare: 30 }, { eticheta: "mai are", valoare: null }], total: 58 }, legenda: "întregul 58; o parte 30" },
    },
    sectiuni: [
      {
        titlu: "1. Parte sau întreg?",
        text: ["Dacă lipsește o **parte**, scădem: parte = întreg − cealaltă parte. Dacă lipsește **întregul**, adunăm părțile."],
        pasi: ["Desenează bara: întregul și părțile.", "Pune „?” unde lipsește.", "Alege operația: lipsește întregul → adunare; lipsește o parte → scădere.", "Fă proba."],
      },
    ],
    exemple: [
      { enunt: "? − 24 = 31", pasi: ["Lipsește întregul (descăzutul): 31 + 24 = 55", "Proba: 55 − 24 = 31"], raspuns: "55" },
      { enunt: "46 + ? = 69", pasi: ["69 − 46 = 23", "Proba: 46 + 23 = 69"], raspuns: "23" },
    ],
    deRetinut: ["Întregul = suma părților.", "O parte = întregul − cealaltă parte."],
    greseli: [{ greseala: "La ? − 24 = 31 scade: 31 − 24.", sfat: "Desenați bara: necunoscutul este întregul, deci adunăm." }],
    jocAcasa: [{ titlu: "Cartea", materiale: "o carte cu pagini numerotate", cum: "Copilul spune câte pagini mai are de citit până la o pagină aleasă și scrie calculul cu „?”." }],
    profesori: {
      cumPredam: [
        "**Concret:** balanța cu cuburi; bancnote ascunse.",
        "**Desen:** modelul în bare (întreg–părți) — metoda Singapore.",
        "**Simbol:** necunoscuta cu „?”, apoi pătrățel.",
      ],
      intrebari: ["Ce lipsește: o parte sau întregul?", "Cum verifici?"],
      verificare: ["Copilul desenează bara pentru 3 exerciții și rezolvă."],
      diferentiere: ["**Sprijin:** numere până la 20.", "**Extindere:** necunoscuta în probleme cu text."],
      materiale: MAT_CALCUL_100,
    },
  },
];
