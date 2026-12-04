import type { LectieTeorie } from "@/domeniu/teorie";

/** Cap. 0 · Recapitulare clasa I */
export const CAP0: LectieTeorie[] = [
  {
    lectie: "c2-l01",
    rezumat: "Ne amintim cum se formează numerele până la 100 din zeci și unități, cum le citim, le scriem și le comparăm.",
    obiective: [
      "să formezi un număr de două cifre din **zeci** și **unități**",
      "să citești și să scrii numerele până la 100, cu cifre și cu litere",
      "să compari și să ordonezi numerele până la 100",
    ],
    descopera: {
      text: [
        "Ana are 4 pachete cu câte 10 creioane și încă 7 creioane libere. Câte creioane are? Nu le numărăm unul câte unul! Numărăm pachetele: 10, 20, 30, 40, apoi creioanele libere: 41, 42, … 47.",
        "Un pachet de 10 se numește **o zece**. Un creion singur este **o unitate**.",
      ],
      vizual: { m: { tip: "numaratoare", tinta: 47, text: "" }, legenda: "47 = 4 zeci și 7 unități" },
    },
    sectiuni: [
      {
        titlu: "1. Zeci și unități",
        text: [
          "Orice număr de două cifre are două „case”: **casa zecilor** (în stânga) și **casa unităților** (în dreapta).",
          "În numărul 47, cifra 4 stă la zeci și valorează 40; cifra 7 stă la unități și valorează 7.",
        ],
        pasi: ["Numără zecile (pachetele de 10).", "Numără unitățile rămase.", "Scrie întâi cifra zecilor, apoi cifra unităților."],
        regula: "Valoarea unei cifre depinde de locul în care stă: 4 la zeci înseamnă 40, 4 la unități înseamnă 4.",
      },
      {
        titlu: "2. Citim și scriem numerele",
        text: [
          "Citim întâi zecile, apoi unitățile: 47 se citește „patruzeci și șapte”.",
          "Atenție la numerele de la 11 la 19: 15 se citește „cincisprezece”, nu „zece și cinci”.",
        ],
        regula: "Când scriem cu litere numerele de la 21 la 99, punem „și” între zeci și unități: douăzeci și trei.",
      },
      {
        titlu: "3. Comparăm numerele",
        text: [
          "Comparăm întâi **zecile**. Numărul cu mai multe zeci este mai mare: 52 > 48, pentru că 5 zeci > 4 zeci.",
          "Dacă zecile sunt egale, comparăm **unitățile**: 36 < 39.",
        ],
        vizual: { m: { tip: "axa", de: 30, pana: 50, pas: 2 }, legenda: "Pe axa numerelor, numărul mai mare stă mai la dreapta." },
        regula: "Semnul < și semnul > au „gura” deschisă mereu spre numărul mai mare.",
      },
    ],
    exemple: [
      { enunt: "Scrie numărul format din 6 zeci și 3 unități.", pasi: ["6 zeci = 60", "60 + 3 = 63"], raspuns: "63 (șaizeci și trei)" },
      { enunt: "Compară 71 și 68.", pasi: ["Zecile: 7 și 6. 7 > 6.", "Deci 71 > 68, nu mai e nevoie să comparăm unitățile."], raspuns: "71 > 68" },
      { enunt: "Ordonează crescător: 45, 54, 40, 49.", pasi: ["Toate au 4 sau 5 zeci. Cel cu 5 zeci (54) e cel mai mare.", "Dintre 40, 45, 49 comparăm unitățile: 0 < 5 < 9."], raspuns: "40, 45, 49, 54" },
    ],
    deRetinut: [
      "Un număr de două cifre = zeci + unități (47 = 40 + 7).",
      "Comparăm întâi zecile, apoi unitățile.",
      "Numerele de la 11 la 19 se citesc altfel: unsprezece, doisprezece, … nouăsprezece.",
    ],
    greseli: [
      { greseala: "Scrie 47 ca 74 (inversează cifrele).", sfat: "Spune cu voce tare „întâi zecile”. Arată pachetele, apoi creioanele libere." },
      { greseala: "Crede că 39 > 41 „pentru că 9 e mare”.", sfat: "Compară întâi zecile: 3 zeci < 4 zeci." },
    ],
    jocAcasa: [
      { titlu: "Magazinul de pachete", materiale: "bețișoare sau creioane, elastice", cum: "Faceți pachete de câte 10 cu elastic. Părintele spune un număr (de ex. 56), copilul îl formează din pachete și bețișoare libere, apoi invers." },
    ],
    profesori: {
      cumPredam: [
        "**Concret:** copiii grupează obiecte în pachete de 10 (bețișoare cu elastic, cuburi lipite). Insistăm pe ideea că 10 unități „se schimbă” într-o zece.",
        "**Desen:** trecem la numărătoarea cu bile (tija Z și tija U) și la desenul „bețe și puncte” (un băț = 10, un punct = 1).",
        "**Simbol:** scriem numărul în tabelul Z | U, apoi fără tabel. Citim corect cu voce tare.",
        "Pentru comparare folosim axa numerelor: numărul mai mare e mai la dreapta.",
      ],
      intrebari: ["Ce înseamnă cifra 4 în 47? Dar în 74?", "Cum știi, fără să numeri, care număr e mai mare?", "Câte zeci are 60? Câte unități?"],
      verificare: ["Copilul formează pe numărătoare un număr dictat și îl scrie corect.", "Explică de ce 52 > 48 folosind cuvântul „zeci”."],
      diferentiere: [
        "**Sprijin:** lucrează doar cu obiecte și tabelul Z | U, numere până la 50.",
        "**Extindere:** „Câte numere de două cifre au cifra zecilor 7?”; numere formate cu cifre date.",
      ],
      materiale: ["bețișoare și elastice", "numărătoarea cu bile", "axa numerelor 0–100 pe perete", "cartonașe cu cifre"],
    },
  },
  {
    lectie: "c2-l13",
    rezumat: "Arătăm numerele de la 10 la 1000 cu metoda Finger Math: sutele cu jetoane de 100, zecile pe mâna stângă, unitățile pe mâna dreaptă.",
    obiective: [
      "să arăți orice număr de la 10 la 999: sutele cu jetoane, zecile și unitățile pe degete",
      "să citești numărul arătat de mâini",
      "să folosești degetele ca sprijin la calculul mental în concentrul 0–1000",
    ],
    descopera: {
      text: [
        "Mâinile noastre sunt un calculator pe care îl avem mereu la noi! Mâna **dreaptă** arată **unitățile**, mâna **stângă** arată **zecile**.",
        "Degetul mare valorează **5** la unități și **50** la zeci. Fiecare dintre celelalte patru degete valorează **1** la unități și **10** la zeci.",
      ],
      vizual: { m: { tip: "degete", valoare: 37 }, indiciu: 2, legenda: "37 = 30 + 7: stânga 3 degete, dreapta degetul mare și 2 degete" },
    },
    sectiuni: [
      {
        titlu: "1. Unitățile pe mâna dreaptă",
        text: ["Unitățile le arătăm pe mâna dreaptă: fiecare deget valorează 1, degetul mare valorează 5. De exemplu, în 18, cele 8 unități sunt degetul mare + trei degete."],
        vizual: { m: { tip: "degete", valoare: 18 }, indiciu: 2, legenda: "18 = 10 + 8: stânga un deget, dreapta degetul mare și 3 degete" },
        regula: "Degetul mare de la mâna dreaptă = 5.",
      },
      {
        titlu: "2. Zecile pe mâna stângă",
        text: ["Mâna stângă lucrează la fel, dar fiecare deget valorează 10 și degetul mare valorează 50. 20 = două degete; 70 = degetul mare + două degete."],
        vizual: { m: { tip: "degete", valoare: 70 }, indiciu: 2 },
      },
      {
        titlu: "3. Sutele: jetoane de 100",
        text: ["Mâinile ajung până la 99. Pentru numerele mai mari punem sutele cu jetoane de 100, iar zecile și unitățile rămân pe degete. 345 = 3 jetoane de 100 + 45 pe degete."],
        vizual: { m: { tip: "degete", valoare: 345 }, indiciu: 2, legenda: "345 = 300 + 40 + 5" },
        regula: "Sutele pe jetoane, zecile pe stânga, unitățile pe dreapta.",
      },
      {
        titlu: "4. Calcul cu degetele",
        text: ["Pentru 234 + 5, jetoanele (200) rămân pe masă; arătăm 34 și adăugăm 5 pe mâna dreaptă: ridicăm degetul mare. Avem acum 239.", "Pentru 546 − 20, coborâm 2 degete de la zeci: rămâne 526."],
        regula: "Degetele ne ajută la început. Scopul este să vedem numărul „în minte”, fără mâini.",
      },
    ],
    exemple: [
      { enunt: "Cum arăți 62 pe degete?", pasi: ["62 = 60 + 2.", "60 pe stânga: degetul mare (50) + un deget (10).", "2 pe dreapta: două degete."], raspuns: "stânga: degetul mare și un deget; dreapta: două degete" },
      { enunt: "Mâinile arată: stânga 4 degete, dreapta degetul mare. Ce număr este?", pasi: ["Stânga: 4 degete = 40.", "Dreapta: degetul mare = 5.", "40 + 5 = 45"], raspuns: "45" },
    ],
    deRetinut: ["Dreapta = unități (mare = 5, deget = 1).", "Stânga = zeci (mare = 50, deget = 10).", "Sutele = jetoane de 100; pe degete rămân zecile și unitățile (10–999)."],
    greseli: [
      { greseala: "Inversează mâinile (zecile pe dreapta).", sfat: "Lipiți un abțibild albastru pe mâna stângă („zeci”) în primele zile." },
      { greseala: "Numără degetul mare ca 1.", sfat: "Repetați: „degetul mare face 5”, cu mâna pe masă." },
    ],
    jocAcasa: [
      { titlu: "Ghicește numărul", materiale: "nimic, doar mâinile", cum: "Părintele arată un număr pe degete, copilul îl spune; apoi schimbați rolurile. Începeți cu 10–99, apoi adăugați jetoane de 100 (hârtiuțe pe care scrie 100)." },
    ],
    profesori: {
      cumPredam: [
        "La clasa a II-a, Finger Math se lucrează **doar în concentrul 10–1000**: sutele cu jetoane de 100, zecile și unitățile pe degete. Numerele 0–9 pe o singură mână sunt materie de clasa I.",
        "Lucrăm cu palmele pe bancă: degetele „apăsate” pe bancă sunt cele numărate.",
        "Ordinea: unitățile 0–9 pe dreapta, apoi zecile pe stânga, apoi numere de două cifre, apoi ± o cifră.",
        "Folosiți atelierul interactiv „Numerele pe degete” la tablă.",
      ],
      intrebari: ["De ce degetul mare valorează 5?", "Cum arăți 50? Dar 55?", "Ce se schimbă pe mâini când adaugi 10?"],
      verificare: ["Copilul arată corect 5 numere dictate în mai puțin de un minut.", "Citește numărul arătat de colegul de bancă."],
      diferentiere: ["**Sprijin:** numere 10–99, fără jetoane.", "**Extindere:** adunări de tipul 37 + 6 cu trecere peste zece (mâna dreaptă „se umple” și trece 10 pe stânga)."],
      materiale: ["atelierul „Numerele pe degete” (pe ecran)", "abțibilduri colorate pentru mâini"],
    },
  },
  {
    lectie: "c2-l02",
    rezumat: "Învățăm trucuri de calcul mental până la 20: „încă unul”, trucul cu 9 și 8, completarea până la 10 și scăderea în pași.",
    obiective: [
      "să aduni repede un număr mic numărând „încă unul”",
      "să aduni cu 9 și cu 8 folosind trucul cu 10",
      "să treci peste 10 completând întâi zecea",
      "să scazi în doi pași, trecând prin 10",
    ],
    descopera: {
      text: [
        "Ai 9 buline în cadru. Mai vin 6. Câte sunt? Cadrul de 10 mai are un singur loc liber! Punem acolo o bulină și cadrul e plin: 10. Din cele 6 au mai rămas 5. 10 + 5 = 15.",
      ],
      vizual: { m: { tip: "cadru10", a: 9, b: 6, operatie: "+" }, indiciu: 1, legenda: "9 + 6 = 9 + 1 + 5 = 15" },
    },
    sectiuni: [
      {
        titlu: "1. „Încă unul” și „încă doi”",
        text: ["Când adunăm 1, spunem numărul care urmează: 7 + 1 = 8. Când adunăm 2, sărim două numere: 7 + 2 = 9."],
        regula: "+1 înseamnă „următorul număr”.",
      },
      {
        titlu: "2. Completarea până la 10",
        text: ["Perechile care fac 10 sunt prietenele noastre: 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5. Le învățăm pe de rost, ca pe un cântec."],
        vizual: { m: { tip: "cadru10", a: 7, b: 3, operatie: "+" }, legenda: "7 + 3 = 10" },
        regula: "Știm mereu cât îi lipsește unui număr până la 10.",
      },
      {
        titlu: "3. Trecerea peste 10 (adunare)",
        text: ["Pentru 8 + 5: lui 8 îi lipsesc 2 până la 10. Desfacem 5 în 2 și 3. Întâi 8 + 2 = 10, apoi 10 + 3 = 13."],
        pasi: ["Cât îi lipsește primului număr până la 10?", "Desfac al doilea număr: acea parte + restul.", "Ajung la 10, apoi adun restul."],
      },
      {
        titlu: "4. Trucul cu 9 și cu 8",
        text: ["9 + un număr = 10 + (numărul − 1). De exemplu: 9 + 7 = 10 + 6 = 16.", "8 + un număr = 10 + (numărul − 2). De exemplu: 8 + 6 = 10 + 4 = 14."],
        regula: "La +9 iau 1 de la celălalt număr, la +8 iau 2.",
      },
      {
        titlu: "5. Scăderea în pași, prin 10",
        text: ["Pentru 13 − 5: coborâm întâi la 10, adică scădem 3. Din cei 5 mai avem de scăzut 2: 10 − 2 = 8."],
        vizual: { m: { tip: "cadru10", a: 13, b: 5, operatie: "−" }, indiciu: 1, legenda: "13 − 3 = 10, 10 − 2 = 8" },
      },
    ],
    exemple: [
      { enunt: "7 + 6 = ?", pasi: ["Lui 7 îi lipsesc 3 până la 10.", "6 = 3 + 3", "7 + 3 = 10, 10 + 3 = 13"], raspuns: "13" },
      { enunt: "9 + 8 = ?", pasi: ["Trucul cu 9: iau 1 de la 8.", "10 + 7 = 17"], raspuns: "17" },
      { enunt: "15 − 7 = ?", pasi: ["15 − 5 = 10 (cobor la 10)", "Din 7 mai am de scăzut 2.", "10 − 2 = 8", "Proba: 8 + 7 = 15"], raspuns: "8" },
    ],
    deRetinut: ["Perechile lui 10: 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5.", "Peste 10 trecem în doi pași: întâi până la 10, apoi restul.", "La scădere coborâm întâi la 10, apoi scădem restul."],
    greseli: [
      { greseala: "Numără pe degete unul câte unul de la 8 până la 13.", sfat: "Lucrați zilnic perechile lui 10, ca să devină automate." },
      { greseala: "La 13 − 5 scade 5 − 3 = 2 (inversează).", sfat: "Desenați cadrul și tăiați bulinele: întâi cele 3 de peste 10." },
    ],
    jocAcasa: [
      { titlu: "Perechile lui 10", materiale: "10 nasturi, o cană", cum: "Ascundeți câțiva nasturi sub cană. Copilul vede câți au rămas afară și spune câți sunt sub cană." },
      { titlu: "Cursa cu zarurile", materiale: "două zaruri", cum: "Aruncați zarurile, adunați punctele cu trucul „până la 10”. Cine spune primul suma câștigă un punct." },
    ],
    profesori: {
      cumPredam: [
        "Lecția reia strategiile din manualul „Adunare-Scădere 0–20” al programului: „încă unul”, trucul cu 9 și 8, completarea până la 10, scăderea în pași.",
        "**Concret:** cadrul de 10 cu jetoane (sau cutia de ouă de 10). Copiii mută fizic jetoanele ca să umple zecea.",
        "**Desen:** cadrul de 10 desenat și „arborele” de descompunere (6 → 1 și 5).",
        "**Simbol:** scriem cei doi pași: 9 + 1 = 10, 10 + 5 = 15. Abia apoi scriem direct rezultatul.",
        "Scopul final este **automatizarea**: copilul răspunde repede, fără să mai „vadă” pașii. Exersați 5 minute zilnic.",
      ],
      intrebari: ["Cât îi lipsește lui 8 până la 10?", "În ce două numere ai desfăcut 6? De ce acestea?", "Cum ai putea verifica rezultatul?"],
      verificare: ["Copilul spune perechile lui 10 fără ezitare.", "Explică pașii la 8 + 5 folosind cuvintele „întâi” și „apoi”."],
      diferentiere: ["**Sprijin:** doar cadrul de 10 cu jetoane, adunări fără trecere.", "**Extindere:** 28 + 5, 47 + 6 (aceeași strategie la unitățile numerelor mai mari)."],
      materiale: ["cadrul de 10 (desenat sau cutie de ouă)", "jetoane de două culori", "exercițiul interactiv „Adunări și scăderi până la 20”"],
    },
  },
  {
    lectie: "c2-l03",
    rezumat: "Recapitulăm adunarea și scăderea numerelor până la 100 fără trecere peste ordin: zeci cu zeci, unități cu unități.",
    obiective: ["să aduni și să scazi zeci întregi (30 + 40, 80 − 50)", "să aduni și să scazi numere de două cifre fără trecere peste ordin", "să verifici rezultatul cu proba"],
    descopera: {
      text: ["Mara are 23 de timbre și primește 14. Le punem pe masă: pachetele de 10 la un loc, timbrele libere la un loc. 2 zeci + 1 zece = 3 zeci; 3 unități + 4 unități = 7 unități. Mara are 37 de timbre."],
      vizual: { m: { tip: "coloana", a: 23, b: 14, operatie: "+" } },
    },
    sectiuni: [
      {
        titlu: "1. Zeci cu zeci, unități cu unități",
        text: ["Adunăm zecile între ele și unitățile între ele. Așa e corect: 23 + 14 = 37.", "La scădere facem la fel: 58 − 23 = 35 (5 zeci − 2 zeci = 3 zeci, 8 unități − 3 unități = 5 unități)."],
        regula: "Nu amestecăm zecile cu unitățile!",
      },
      {
        titlu: "2. În coloană",
        text: ["Scriem unitățile sub unități și zecile sub zeci. Calculăm de la dreapta la stânga: întâi unitățile, apoi zecile."],
        pasi: ["Așază numerele: U sub U, Z sub Z.", "Calculează unitățile.", "Calculează zecile."],
      },
      {
        titlu: "3. Proba",
        text: ["Verificăm adunarea cu o scădere: 37 − 14 = 23. Verificăm scăderea cu o adunare: 35 + 23 = 58."],
        regula: "Proba adunării se face prin scădere, proba scăderii prin adunare.",
      },
    ],
    exemple: [
      { enunt: "40 + 30 = ?", pasi: ["4 zeci + 3 zeci = 7 zeci"], raspuns: "70" },
      { enunt: "76 − 42 = ?", pasi: ["Unitățile: 6 − 2 = 4", "Zecile: 7 − 4 = 3", "Proba: 34 + 42 = 76"], raspuns: "34" },
    ],
    deRetinut: ["Adunăm/scădem unitățile cu unitățile și zecile cu zecile.", "În coloană începem din dreapta.", "Facem mereu proba."],
    greseli: [
      { greseala: "Adună cifra zecilor cu cifra unităților (23 + 14 = 28).", sfat: "Folosiți tabelul Z | U sau colorați zecile și unitățile diferit." },
      { greseala: "Așază numerele strâmb în coloană.", sfat: "Lucrați pe caiet cu pătrățele: o cifră într-un pătrățel." },
    ],
    jocAcasa: [{ titlu: "Banii din pușculiță", materiale: "bancnote de 10 lei și monede de 1 leu (sau de jucărie)", cum: "Puneți 34 de lei, apoi adăugați 25. Copilul numără întâi bancnotele de 10, apoi monedele." }],
    profesori: {
      cumPredam: [
        "**Concret:** bețișoare (pachete de 10 și bețișoare libere) sau bani (10 lei și 1 leu).",
        "**Desen:** blocuri S/Z/U desenate sau numărătoarea; colorăm zecile și unitățile diferit.",
        "**Simbol:** calcul pe orizontală (descompunând), apoi în coloană.",
        "Introducem proba ca obicei: fiecare exercițiu se verifică.",
      ],
      intrebari: ["Ce aduni întâi? De ce?", "Cum verifici rezultatul?", "Poți rezolva în minte, fără coloană?"],
      verificare: ["Rezolvă corect 5 exerciții și face proba la fiecare."],
      diferentiere: ["**Sprijin:** doar zeci întregi (30 + 40), cu bețișoare.", "**Extindere:** exerciții cu un termen necunoscut: 23 + ? = 57."],
      materiale: ["bețișoare", "bani de jucărie", "tabel Z | U"],
    },
  },
  {
    lectie: "c2-l04",
    rezumat: "Rezolvăm probleme cu o singură operație: înțelegem povestea, o desenăm cu bare și alegem operația potrivită.",
    obiective: ["să găsești în problemă ce știi și ce cauți", "să desenezi problema cu modelul bară", "să alegi adunarea sau scăderea și să scrii răspunsul complet"],
    descopera: {
      text: ["Pe un raft sunt 25 de cărți. Pe alt raft sunt 13 cărți. Câte cărți sunt în total? Desenăm două bare una lângă alta: întregul e mai lung decât fiecare parte. Când căutăm întregul, adunăm."],
      vizual: { m: { tip: "bara", parti: [{ eticheta: "raftul 1", valoare: 25 }, { eticheta: "raftul 2", valoare: 13 }], total: null } },
    },
    sectiuni: [
      {
        titlu: "1. Cei 4 pași ai rezolvării",
        text: ["Fiecare problemă o rezolvăm la fel, ca niște detectivi."],
        pasi: ["**Ce știu?** Subliniez numerele și ce înseamnă ele.", "**Ce caut?** Încercuiesc întrebarea.", "**Desenez** problema cu bare.", "**Calculez** și scriu răspunsul cu cuvinte. Fac proba."],
      },
      {
        titlu: "2. Parte + parte = întreg",
        text: ["Dacă știu ambele părți și caut întregul, **adun**. Dacă știu întregul și o parte, **scad** ca să aflu cealaltă parte."],
        vizual: { m: { tip: "bara", parti: [{ eticheta: "băieți", valoare: 12 }, { eticheta: "fete", valoare: null }], total: 27 }, legenda: "27 − 12 = 15 fete" },
        regula: "Caut întregul → adun. Caut o parte → scad.",
      },
    ],
    exemple: [
      { enunt: "Într-o clasă sunt 27 de elevi. 12 sunt băieți. Câte fete sunt?", pasi: ["Știu: total 27, băieți 12.", "Caut: fetele (o parte).", "27 − 12 = 15", "Proba: 15 + 12 = 27"], raspuns: "În clasă sunt 15 fete." },
      { enunt: "Ioana are 34 de lei și primește 25 de lei. Câți lei are acum?", pasi: ["Caut întregul.", "34 + 25 = 59"], raspuns: "Ioana are acum 59 de lei." },
    ],
    deRetinut: ["Citesc problema de două ori.", "Desenez bara: întregul sus, părțile jos.", "Scriu răspunsul într-o propoziție."],
    greseli: [
      { greseala: "Adună toate numerele din problemă, fără să citească întrebarea.", sfat: "Încercuiți întrebarea înainte de orice calcul." },
      { greseala: "Scrie doar numărul la răspuns.", sfat: "Cereți mereu răspunsul „cu cuvinte”: 15 fete." },
    ],
    jocAcasa: [{ titlu: "Povești din bucătărie", materiale: "fructe sau biscuiți", cum: "Inventați împreună o problemă cu ce aveți pe masă. Copilul o desenează cu bare și o rezolvă, apoi inventează el una pentru părinte." }],
    profesori: {
      cumPredam: [
        "Modelul bară (metoda Singapore) este „puntea” dintre povestea concretă și operație. Îl folosim la toate problemele, din prima zi.",
        "**Concret:** dramatizăm problema cu obiecte; **Desen:** bara (întreg/părți); **Simbol:** operația și răspunsul.",
        "Lucrăm întâi cu probleme fără numere („Câteva mere… mai vin câteva…”), ca să discutăm doar ce se întâmplă.",
        "Cerem mereu cei 4 pași și proba.",
      ],
      intrebari: ["Ce cauți: întregul sau o parte?", "Unde pui numărul acesta pe bară?", "Răspunsul tău are sens?"],
      verificare: ["Copilul desenează corect bara pentru 3 probleme diferite.", "Explică de ce a ales adunarea sau scăderea."],
      diferentiere: ["**Sprijin:** probleme ilustrate cu numere mici.", "**Extindere:** copilul compune o problemă după un desen cu bare dat."],
      materiale: ["benzi de hârtie colorată pentru bare", "fișe cu probleme ilustrate"],
    },
  },
  {
    lectie: "c2-l05",
    rezumat: "Fișă de recapitulare pentru tot ce am învățat în clasa I: numere până la 100, calcul și probleme.",
    obiective: ["să verifici ce îți amintești din clasa I", "să descoperi ce mai trebuie exersat înainte de numerele până la 1000"],
    descopera: { text: ["Înainte să mergem mai departe, verificăm „bagajul” din clasa I. Fiecare exercițiu greșit ne arată ce lecție să mai citim."] },
    sectiuni: [
      { titlu: "Ce recapitulăm", text: ["Numerele până la 100 (zeci și unități, comparare).", "Calculul mental până la 20 (trecerea peste 10).", "Adunarea și scăderea până la 100.", "Problemele cu o operație și modelul bară."] },
    ],
    exemple: [
      { enunt: "Compară 58 cu 85.", pasi: ["5 zeci < 8 zeci"], raspuns: "58 < 85" },
      { enunt: "9 + 5 = ?", pasi: ["9 + 1 = 10", "10 + 4 = 14"], raspuns: "14" },
    ],
    deRetinut: ["Dacă greșești un tip de exercițiu, întoarce-te la lecția lui din Cap. 0."],
    greseli: [{ greseala: "Rezolvă grăbit și nu face proba.", sfat: "La recapitulare cerem proba la fiecare calcul." }],
    jocAcasa: [{ titlu: "Detectivul de greșeli", materiale: "o foaie", cum: "Părintele scrie 5 calcule, unul greșit. Copilul îl găsește și îl corectează." }],
    profesori: {
      cumPredam: ["Folosiți testul inițial al clasei a II-a pentru a vedea nivelul fiecărui copil.", "Grupați copiii după rezultate și reluați lecțiile din Cap. 0 doar cu cei care au nevoie."],
      intrebari: ["Ce ți s-a părut ușor? Ce ți s-a părut greu?"],
      verificare: ["Testul inițial (calificativ și raport pe teme)."],
      diferentiere: ["**Sprijin:** reluați cu obiecte concrete.", "**Extindere:** trec direct la Cap. 1."],
      materiale: ["testul inițial", "fișa de recapitulare generată pentru lecție"],
    },
    recapituleaza: ["c2-l01", "c2-l13", "c2-l02", "c2-l03", "c2-l04"],
  },
];
