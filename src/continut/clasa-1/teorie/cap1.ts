import type { LectieTeorie } from "@/domeniu/teorie";

const MAT_CALCUL = ["cadrul de 10 (și două cadre pentru 0–20)", "buline sau capace de două culori", "degetele (Finger Math)", "axa numerelor 0–20", "balanța de jucărie sau desenată"];

/** Cap. 1 · Adunarea și scăderea 0–31 */
export const CAP1: LectieTeorie[] = [
  {
    lectie: "c1-l07",
    rezumat: "**Adunarea** înseamnă a pune împreună. Semnul **+** se citește „plus”, iar rezultatul se numește **sumă**.",
    obiective: ["să aduni numere până la 10", "să folosești cadrul de 10 și degetele", "să numeri mai departe de la numărul mai mare"],
    descopera: {
      text: ["În coș sunt 4 mere. Bunica mai pune 3. Câte mere sunt acum? Punem împreună: 4 și încă 3 fac 7. Scriem: 4 + 3 = 7."],
      vizual: { m: { tip: "cadru10", a: 4, b: 3, operatie: "+" }, legenda: "4 + 3 = 7" },
    },
    sectiuni: [
      {
        titlu: "1. Termeni și sumă",
        text: ["În 4 + 3 = 7, numerele 4 și 3 sunt **termenii**, iar 7 este **suma** (totalul)."],
        regula: "termen + termen = sumă",
      },
      {
        titlu: "2. Numărăm mai departe",
        text: ["Nu mai numărăm totul de la 1. Pornim de la numărul **mai mare** și numărăm mai departe: pentru 2 + 6, pornim de la 6 și spunem: 7, 8."],
        pasi: ["Alege numărul mai mare.", "Ține-l „în cap”.", "Numără mai departe atâția pași cât arată celălalt număr."],
      },
      {
        titlu: "3. Cu 5 pe degete",
        text: ["Pe mâna dreaptă, degetul mare valorează 5. Pentru 5 + 3 ridicăm degetul mare și încă 3 degete: 8."],
        vizual: { m: { tip: "degete", valoare: 8, doarDreapta: true }, legenda: "5 + 3 = 8" },
      },
    ],
    exemple: [
      { enunt: "2 + 6 = ?", pasi: ["Pornim de la 6.", "Numărăm mai departe 2 pași: 7, 8."], raspuns: "8" },
      { enunt: "Ioana are 5 creioane și primește 4. Câte are?", pasi: ["Punem împreună: 5 + 4 = 9"], raspuns: "9 creioane" },
    ],
    deRetinut: ["Adunarea = punem împreună.", "Pornim de la numărul mai mare.", "Orice număr + 0 rămâne același."],
    greseli: [
      { greseala: "Numără și numărul de pornire: pentru 6 + 2 spune „6, 7” și scrie 7.", sfat: "Numărul de pornire îl ținem „în cap”; numărăm doar pașii noi: „7, 8”." },
    ],
    jocAcasa: [{ titlu: "Zarurile adunării", materiale: "două zaruri", cum: "Aruncați zarurile; copilul spune suma fără să numere fiecare punct (recunoaște fețele zarului)." }],
    profesori: {
      cumPredam: [
        "**Concret:** două grupe de obiecte reunite într-una (adunare ca reuniune) și „se mai adaugă” (adunare ca adăugare).",
        "**Desen:** cadrul de 10 cu două culori; degetele (Finger Math).",
        "**Simbol:** scrierea 4 + 3 = 7 și citirea „patru plus trei egal șapte”.",
        "Treceți rapid de la numărarea tuturor obiectelor la „numărăm mai departe” și apoi la fapte știute pe de rost (dublurile, +1, +2).",
      ],
      intrebari: ["De ce e mai rapid să pornim de la numărul mai mare?", "Ce se întâmplă dacă adunăm 0?", "Ce alte două numere dau tot 7?"],
      verificare: ["Copilul calculează 10 adunări până la 10 în cel mult un minut, fără să numere pe degete unu câte unu."],
      diferentiere: ["**Sprijin:** cadrul de 10 și obiecte.", "**Extindere:** toate felurile în care se poate scrie 8 ca sumă (8 = 4 + 4 = 5 + 3 = 6 + 2)."],
      materiale: MAT_CALCUL,
    },
  },
  {
    lectie: "c1-l08",
    rezumat: "**Scăderea** înseamnă a lua de la. Semnul **−** se citește „minus”, iar rezultatul se numește **diferență** (rest).",
    obiective: ["să scazi numere până la 10", "să tai obiecte și să numeri ce rămâne", "să numeri înapoi"],
    descopera: {
      text: ["Pe ramură stau 9 vrăbiuțe. Zboară 4. Câte rămân? Le tăiem pe cele 4 care au zburat și numărăm ce a rămas: 5. Scriem: 9 − 4 = 5."],
      vizual: { m: { tip: "cadru10", a: 9, b: 4, operatie: "−" }, legenda: "9 − 4 = 5" },
    },
    sectiuni: [
      {
        titlu: "1. Descăzut, scăzător, diferență",
        text: ["În 9 − 4 = 5: 9 este **descăzutul** (cât aveam), 4 este **scăzătorul** (cât luăm), 5 este **diferența** (cât rămâne)."],
        regula: "descăzut − scăzător = diferență",
      },
      {
        titlu: "2. Numărăm înapoi",
        text: ["Pentru 8 − 3 pornim de la 8 și facem 3 pași înapoi: 7, 6, 5."],
        pasi: ["Pornește de la descăzut.", "Fă atâția pași înapoi cât arată scăzătorul.", "Unde te oprești este diferența."],
      },
      {
        titlu: "3. Scăderea și adunarea sunt „prietene”",
        text: ["Dacă 5 + 4 = 9, atunci 9 − 4 = 5 și 9 − 5 = 4. Cu trei numere putem scrie o familie de calcule."],
      },
    ],
    exemple: [
      { enunt: "10 − 3 = ?", pasi: ["Pornim de la 10, 3 pași înapoi: 9, 8, 7."], raspuns: "7" },
      { enunt: "Ai 7 baloane, se sparg 2. Câte rămân?", pasi: ["7 − 2 = 5"], raspuns: "5 baloane" },
    ],
    deRetinut: ["Scăderea = luăm de la.", "Diferența este cât rămâne.", "Nu putem lua mai mult decât avem (la clasa I)."],
    greseli: [{ greseala: "Scrie 3 − 8 în loc de 8 − 3.", sfat: "Primul număr este cât avem; întrebați „câte aveai la început?”." }],
    jocAcasa: [{ titlu: "Popicele", materiale: "10 sticle de plastic, o minge", cum: "După fiecare aruncare, copilul spune: „Erau 10, au căzut 4, au rămas 6” și scrie 10 − 4 = 6." }],
    profesori: {
      cumPredam: [
        "**Concret:** se iau obiecte dintr-o grupă (scădere ca luare) și se compară două grupe (cu cât mai mult?).",
        "**Desen:** tăiem bulinele din cadrul de 10; săgeți înapoi pe axă.",
        "**Simbol:** 9 − 4 = 5 și familia de fapte 4 + 5, 5 + 4, 9 − 4, 9 − 5.",
      ],
      intrebari: ["Cum verifici o scădere cu o adunare?", "Ce rămâne dacă scazi 0? Dar dacă scazi tot?", "Ce familie de calcule scrii cu 3, 6 și 9?"],
      verificare: ["Copilul scrie familia de calcule pentru trei numere date.", "Rezolvă scăderi până la 10 fără să le numere pe degete."],
      diferentiere: ["**Sprijin:** obiecte reale, tăiate pe fișă.", "**Extindere:** scăderi cu numărul necunoscut (9 − ? = 5)."],
      materiale: MAT_CALCUL,
    },
  },
  {
    lectie: "c1-l09",
    rezumat: "**Prietenii lui 10** sunt perechile care fac împreună 10: 1 și 9, 2 și 8, 3 și 7, 4 și 6, 5 și 5.",
    obiective: ["să știi pe de rost perechile care fac 10", "să completezi cadrul de 10", "să găsești cât lipsește până la 10"],
    descopera: {
      text: ["Cadrul de 10 are 10 căsuțe. Dacă 7 sunt pline, câte sunt goale? 3. Deci 7 și 3 sunt prieteni: 7 + 3 = 10."],
      vizual: { m: { tip: "cadru10", a: 7, b: 3, operatie: "+", lipsa: true }, legenda: "7 + 3 = 10" },
    },
    sectiuni: [
      {
        titlu: "1. Toate perechile",
        text: ["1 + 9 = 10, 2 + 8 = 10, 3 + 7 = 10, 4 + 6 = 10, 5 + 5 = 10. Și invers: 9 + 1, 8 + 2, 7 + 3, 6 + 4."],
        regula: "Prietenii lui 10 îi știm „pe de rost”: ne ajută la toate calculele mari.",
      },
      {
        titlu: "2. Cu degetele",
        text: ["Ridicăm toate cele 10 degete. Dacă îndoim 4, rămân ridicate 6. Deci 4 + 6 = 10."],
      },
    ],
    exemple: [
      { enunt: "6 + ? = 10", pasi: ["În cadru sunt 6 buline; căsuțe goale: 4."], raspuns: "4" },
      { enunt: "Care pereche face 10: 3 și 6 sau 2 și 8?", pasi: ["3 + 6 = 9", "2 + 8 = 10"], raspuns: "2 și 8" },
    ],
    deRetinut: ["1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5 fac 10.", "Prietenul lui 10 = căsuțele goale din cadru."],
    greseli: [{ greseala: "Confundă prietenul lui 6 (4) cu prietenul lui 4 (6).", sfat: "Verificați cu cadrul: număr de buline plus căsuțe goale trebuie să facă 10." }],
    jocAcasa: [{ titlu: "Perechile lui 10", materiale: "cărți de joc de la 1 la 9", cum: "Cărțile stau cu fața în sus; copilul scoate perechi care fac 10 și le adună în fața lui." }],
    profesori: {
      cumPredam: [
        "**Concret:** 10 capace în două culori; toate felurile de a le împărți.",
        "**Desen:** cadrul de 10 completat; „curcubeul lui 10” (arce între 1–9, 2–8…).",
        "**Simbol:** perechile scrise ca adunări și ca numere care lipsesc (7 + ? = 10).",
        "Exersați zilnic 2–3 minute până la automatizare: este baza trecerii peste 10 și a calculului 0–100.",
      ],
      intrebari: ["De ce 5 + 5 este o pereche specială?", "Dacă știi că 3 + 7 = 10, cât face 10 − 7?", "Care e prietenul lui 0?"],
      verificare: ["Copilul spune prietenul lui 10 pentru orice număr 1–9 în cel mult 3 secunde."],
      diferentiere: ["**Sprijin:** cadrul de 10 la vedere.", "**Extindere:** prietenii lui 20 (13 + 7) și ai lui 100 cu zeci (30 + 70)."],
      materiale: MAT_CALCUL,
    },
  },
  {
    lectie: "c1-l10",
    rezumat: "Când lipsește un număr dintr-un calcul, îl aflăm cu **operația inversă**. Balanța ne ajută să vedem egalitatea.",
    obiective: ["să afli un termen necunoscut", "să afli descăzutul sau scăzătorul", "să faci proba"],
    descopera: {
      text: ["Pe un taler sunt 5 cuburi și o cutie închisă. Pe celălalt taler sunt 8 cuburi. Balanța stă dreaptă. Câte cuburi sunt în cutie? 5 + ? = 8, deci în cutie sunt 3."],
      vizual: { m: { tip: "balanta", stanga: "5 + ?", dreapta: "8", valStanga: 8, valDreapta: 8, necunoscut: "stanga" }, legenda: "5 + 3 = 8" },
    },
    sectiuni: [
      {
        titlu: "1. Termenul necunoscut",
        text: ["Dacă știm suma și un termen, aflăm celălalt termen prin **scădere**: din sumă scădem termenul cunoscut."],
        regula: "termen necunoscut = sumă − termen cunoscut",
      },
      {
        titlu: "2. La scădere",
        text: ["Pentru ? − 3 = 6, numărul necunoscut este cât aveam: îl aflăm prin **adunare**, 6 + 3 = 9. Pentru 9 − ? = 6, aflăm cât am luat: 9 − 6 = 3."],
        pasi: ["Ce lipsește: întregul sau o parte?", "Întregul se află prin adunare.", "O parte se află prin scădere.", "Fă proba punând numărul găsit în locul semnului întrebării."],
      },
    ],
    exemple: [
      { enunt: "? + 4 = 11", pasi: ["11 − 4 = 7", "Proba: 7 + 4 = 11"], raspuns: "7" },
      { enunt: "15 − ? = 10", pasi: ["15 − 10 = 5", "Proba: 15 − 5 = 10"], raspuns: "5" },
    ],
    deRetinut: ["Balanța dreaptă: cele două părți sunt egale.", "Partea care lipsește: prin scădere; întregul: prin adunare.", "Facem mereu proba."],
    greseli: [{ greseala: "La ? − 3 = 6 scrie 3 (scade în loc să adune).", sfat: "Întrebați: „Numărul căutat este mai mare sau mai mic decât 6?” — e mai mare, deci adunăm." }],
    jocAcasa: [{ titlu: "Ce e sub pahar?", materiale: "nasturi, un pahar", cum: "Părintele pune 12 nasturi, ascunde câțiva sub pahar și lasă restul la vedere. Copilul spune câți sunt ascunși și scrie calculul." }],
    profesori: {
      cumPredam: [
        "**Concret:** balanța cu cuburi și o cutie închisă; „ascunsul” sub pahar.",
        "**Desen:** modelul în bare: întregul sus, părțile jos, o parte cu „?”.",
        "**Simbol:** 5 + ? = 8, apoi pătrățelul și, mai târziu, litera a.",
        "Legați termenul necunoscut de familia de calcule: 5 + 3 = 8 ⇒ 8 − 5 = 3.",
      ],
      intrebari: ["Cum știi dacă aduni sau scazi?", "Cum verifici răspunsul?", "Ce număr pui în ambele căsuțe la ? + ? = 10?"],
      verificare: ["Copilul rezolvă 6 exerciții cu necunoscuta în locuri diferite și face proba."],
      diferentiere: ["**Sprijin:** balanța desenată și obiecte.", "**Extindere:** necunoscuta în două locuri (? + ? = 14, cu numere egale)."],
      materiale: MAT_CALCUL,
    },
  },
  {
    lectie: "c1-l11",
    rezumat: "La adunări și scăderi ca 13 + 4 sau 17 − 5, zecea rămâne pe loc; calculăm doar **unitățile**.",
    obiective: ["să aduni și să scazi 0–20 fără trecere peste 10", "să vezi zecea și unitățile într-un număr", "să folosești calculele știute până la 10"],
    descopera: {
      text: ["Ai un pachet de 10 biscuiți și încă 3. Mai primești 4. Pachetul rămâne întreg, iar biscuiții liberi devin 3 + 4 = 7. Ai 10 și 7, adică 17."],
      vizual: { m: { tip: "cadru10", a: 13, b: 4, operatie: "+" }, legenda: "13 + 4 = 17: zecea plină rămâne" },
    },
    sectiuni: [
      {
        titlu: "1. Unități cu unități",
        text: ["13 + 4: zecea rămâne, iar unitățile 3 + 4 = 7. Rezultatul are o zece și 7 unități: 17."],
        regula: "Zecea stă pe loc; calculăm unitățile.",
      },
      {
        titlu: "2. Folosim ce știm până la 10",
        text: ["Dacă știm 2 + 5 = 7, atunci știm și 12 + 5 = 17. Dacă știm 8 − 3 = 5, atunci știm și 18 − 3 = 15."],
      },
    ],
    exemple: [
      { enunt: "16 − 4 = ?", pasi: ["Unitățile: 6 − 4 = 2", "O zece și 2 unități."], raspuns: "12" },
      { enunt: "10 + 9 = ?", pasi: ["O zece și 9 unități."], raspuns: "19" },
    ],
    deRetinut: ["13 + 4: 3 + 4 = 7, deci 17.", "Calculul până la 10 ne ajută până la 20."],
    greseli: [{ greseala: "Adună zecea la unități: 13 + 4 scris 8.", sfat: "Despărțiți numărul cu o liniuță: 1 | 3; zecea nu se amestecă cu unitățile." }],
    jocAcasa: [{ titlu: "Pachetul și biscuiții", materiale: "o cutie cu 10 obiecte, obiecte libere", cum: "Copilul ține cutia închisă (10) și adaugă sau ia obiecte libere, spunând calculul." }],
    profesori: {
      cumPredam: [
        "**Concret:** mănunchiul de 10 + bețișoare libere; operăm doar cu cele libere.",
        "**Desen:** două cadre de 10: primul plin, al doilea parțial.",
        "**Simbol:** analogia 3 + 4 = 7 ⇒ 13 + 4 = 17.",
      ],
      intrebari: ["Ce rămâne la fel și ce se schimbă în 13 + 4?", "Ce calcul până la 10 te ajută la 19 − 6?"],
      verificare: ["Copilul rezolvă perechi analogice (5 + 3 și 15 + 3) și explică legătura."],
      diferentiere: ["**Sprijin:** cadre duble cu buline.", "**Extindere:** trei termeni (12 + 3 + 4)."],
      materiale: MAT_CALCUL,
    },
  },
  {
    lectie: "c1-l12",
    rezumat: "Pentru 8 + 5 **completăm întâi până la 10**, apoi adăugăm ce a rămas: 8 + 5 = 8 + 2 + 3 = 13.",
    obiective: ["să aduni cu trecere peste 10", "să descompui al doilea număr", "să folosești prietenii lui 10"],
    descopera: {
      text: ["Cadrul are 8 buline. Mai punem 5: întâi 2, ca să umplem cadrul (8 + 2 = 10), apoi celelalte 3 în cadrul următor. Avem 10 și 3, adică 13."],
      vizual: { m: { tip: "cadru10", a: 8, b: 5, operatie: "+" }, legenda: "8 + 5 = 8 + 2 + 3 = 13" },
    },
    sectiuni: [
      {
        titlu: "1. Completăm până la 10",
        text: ["Ne întrebăm: cât îi lipsește primului număr până la 10? Pentru 8 lipsesc 2."],
        pasi: ["Cât lipsește până la 10? (prietenul lui 10)", "Desparte al doilea număr: 5 = 2 + 3.", "8 + 2 = 10", "10 + 3 = 13"],
        regula: "Prin 10: întâi până la 10, apoi mai departe.",
      },
      {
        titlu: "2. Numărul mai mare întâi",
        text: ["La 4 + 9 e mai ușor să pornim de la 9: 9 + 1 = 10, apoi 10 + 3 = 13. Ordinea termenilor nu schimbă suma."],
      },
    ],
    exemple: [
      { enunt: "7 + 6 = ?", pasi: ["7 + 3 = 10", "6 = 3 + 3", "10 + 3 = 13"], raspuns: "13" },
      { enunt: "9 + 8 = ?", pasi: ["9 + 1 = 10", "8 = 1 + 7", "10 + 7 = 17"], raspuns: "17" },
    ],
    deRetinut: ["Întâi până la 10, apoi restul.", "Folosim prietenii lui 10.", "9 + un număr: rezultatul are cu 1 mai puțin la unități (9 + 6 = 15)."],
    greseli: [{ greseala: "Uită partea rămasă: 8 + 5 = 10.", sfat: "Scrieți descompunerea sub număr (5 = 2 + 3) și bifați fiecare parte folosită." }],
    jocAcasa: [{ titlu: "Umple cutia de ouă", materiale: "o cutie de 10 ouă, capace", cum: "Copilul pune 7 capace, apoi încă 5: umple cutia și pune restul alături. Spune: „7 + 3 = 10, plus 2 fac 12”." }],
    profesori: {
      cumPredam: [
        "**Concret:** două cadre de 10 și capace; mutăm fizic bulinele ca să umplem primul cadru.",
        "**Desen:** „ramura” de descompunere sub al doilea termen (5 → 2 și 3).",
        "**Simbol:** 8 + 5 = 8 + 2 + 3 = 13.",
        "Strategia „prin 10” este pilonul calculului mintal din clasele I–II; nu o înlocuiți cu numărarea pe degete.",
      ],
      intrebari: ["De ce ne oprim la 10?", "Cum descompui 6 pentru 7 + 6?", "Ce strategie folosești pentru 9 + 7?"],
      verificare: ["Copilul explică pașii pentru 3 exerciții și le scrie cu descompunerea."],
      diferentiere: ["**Sprijin:** cadrele de 10 interactive din aplicație (pune bulinele cu click).", "**Extindere:** dubluri apropiate: 7 + 8 = 7 + 7 + 1."],
      materiale: MAT_CALCUL,
    },
  },
  {
    lectie: "c1-l13",
    rezumat: "Pentru 13 − 5 **coborâm întâi la 10**, apoi scădem ce a rămas: 13 − 5 = 13 − 3 − 2 = 8.",
    obiective: ["să scazi cu trecere peste 10", "să descompui scăzătorul", "să verifici scăderea prin adunare"],
    descopera: {
      text: ["Ai 13 timbre: o foaie de 10 și 3 libere. Trebuie să dai 5. Dai întâi cele 3 libere (rămâi cu 10), apoi rupi încă 2 din foaie. Îți rămân 8."],
      vizual: { m: { tip: "cadru10", a: 13, b: 5, operatie: "−" }, legenda: "13 − 5 = 13 − 3 − 2 = 8" },
    },
    sectiuni: [
      {
        titlu: "1. Coborâm la 10",
        text: ["Scădem întâi unitățile, ca să ajungem fix la 10. Apoi scădem restul din 10."],
        pasi: ["Câte unități are descăzutul? (la 13: 3)", "Desparte scăzătorul: 5 = 3 + 2.", "13 − 3 = 10", "10 − 2 = 8"],
        regula: "Prin 10: întâi până la 10, apoi din 10.",
      },
      {
        titlu: "2. Proba",
        text: ["Verificăm prin adunare: 8 + 5 = 13. Dacă obținem descăzutul, scăderea e corectă."],
      },
    ],
    exemple: [
      { enunt: "15 − 7 = ?", pasi: ["15 − 5 = 10", "7 = 5 + 2", "10 − 2 = 8"], raspuns: "8" },
      { enunt: "12 − 9 = ?", pasi: ["12 − 2 = 10", "9 = 2 + 7", "10 − 7 = 3"], raspuns: "3" },
    ],
    deRetinut: ["Întâi coborâm la 10, apoi scădem restul.", "Proba scăderii se face prin adunare."],
    greseli: [{ greseala: "Scade unitățile „pe dos”: 13 − 5 scrie 12 (5 − 3 = 2).", sfat: "Întrebați: „Poți lua 5 din 3 bucăți libere?” — nu; atunci desfacem zecea." }],
    jocAcasa: [{ titlu: "Magazinul cu rest", materiale: "monede de jucărie de 1 leu și una de 10 lei", cum: "Copilul are 10 lei și 4 lei. Cumpără ceva de 6 lei: dă întâi 4 lei, apoi schimbă zecea și mai dă 2." }],
    profesori: {
      cumPredam: [
        "**Concret:** zecea (foaia, mănunchiul) se desface doar după ce s-au terminat unitățile libere.",
        "**Desen:** cadrul plin + cadrul parțial; tăiem întâi din cadrul parțial.",
        "**Simbol:** 13 − 5 = 13 − 3 − 2 = 8 și proba 8 + 5 = 13.",
        "Arătați și strategia „cât mai trebuie de la 5 la 13” pentru copiii care preferă adunarea.",
      ],
      intrebari: ["De ce ne oprim la 10?", "Cum afli rezultatul gândind adunarea?", "Ce probă faci?"],
      verificare: ["Copilul rezolvă 5 scăderi cu trecere și face proba la fiecare."],
      diferentiere: ["**Sprijin:** cadrul interactiv din aplicație (taie bulinele cu click).", "**Extindere:** scăderi cu necunoscută (14 − ? = 6)."],
      materiale: MAT_CALCUL,
    },
  },
  {
    lectie: "c1-l14",
    rezumat: "Recapitulăm adunarea și scăderea până la 31, fără și cu trecere peste zece, prin numărare și prin zecea următoare.",
    obiective: ["să aduni și să scazi în concentrul 0–31", "să alegi strategia potrivită", "să rezolvi probleme simple"],
    descopera: {
      text: ["Calendarul unei luni are până la 31 de zile. Dacă azi e 18 și ziua ta e peste 5 zile, ce dată va fi? 18 + 2 = 20, apoi 20 + 3 = 23."],
      vizual: { m: { tip: "axa", de: 17, pana: 24, pas: 1, marcaj: 18 }, legenda: "18 + 5 = 23, prin 20" },
    },
    sectiuni: [
      {
        titlu: "1. Fără trecere",
        text: ["Zecile rămân pe loc; calculăm unitățile: 21 + 6 = 27, 28 − 5 = 23."],
      },
      {
        titlu: "2. Cu trecere: prin zecea următoare sau dinainte",
        text: ["La adunare mergem întâi până la zecea următoare: 19 + 4 = 19 + 1 + 3 = 23. La scădere coborâm la zecea dinainte: 23 − 5 = 23 − 3 − 2 = 18."],
        regula: "Prin zeci întregi: 10, 20, 30.",
      },
    ],
    exemple: [
      { enunt: "27 + 4 = ?", pasi: ["27 + 3 = 30", "30 + 1 = 31"], raspuns: "31" },
      { enunt: "Erau 22 de copii în sală. Au ieșit 6. Câți au rămas?", pasi: ["22 − 2 = 20", "20 − 4 = 16"], raspuns: "16 copii" },
    ],
    deRetinut: ["Fără trecere: doar unitățile.", "Cu trecere: prin zecea întreagă.", "Problemele: ce știu, ce caut, ce operație."],
    greseli: [{ greseala: "Trece prin 10 la 28 + 3 și scrie 13.", sfat: "Zecea următoare după 28 este 30, nu 10. Arătați pe axă." }],
    jocAcasa: [{ titlu: "Calendarul familiei", materiale: "calendarul lunii", cum: "Puneți întrebări: „Ce dată va fi peste 6 zile?”, „Câte zile mai sunt până pe 30?”." }],
    profesori: {
      cumPredam: [
        "**Concret:** trei cadre de 10 pe bancă sau calendarul clasei.",
        "**Desen:** axa 0–31 cu salturi prin 10, 20, 30.",
        "**Simbol:** scrierea descompunerii; alegerea strategiei potrivite.",
      ],
      intrebari: ["Când trecem peste o zece?", "Ce strategie folosești la 29 + 2?", "Cum verifici?"],
      verificare: ["Fișă mixtă 0–31 (fără și cu trecere) și o problemă simplă rezolvată cu desen."],
      diferentiere: ["**Sprijin:** cadrele de 10 și axa.", "**Extindere:** probleme inventate de copii pornind de la un calcul dat."],
      materiale: MAT_CALCUL,
    },
    recapituleaza: ["c1-l07", "c1-l08", "c1-l09", "c1-l10", "c1-l11", "c1-l12", "c1-l13"],
  },
];
