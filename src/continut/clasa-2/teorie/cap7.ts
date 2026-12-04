import type { LectieTeorie } from "@/domeniu/teorie";

const PASI_PROBLEMA = ["**Ce știu?** Subliniez datele.", "**Ce caut?** Încercuiesc întrebarea.", "**Desenez** cu bare.", "**Calculez**, scriu răspunsul și fac proba."];

/** Cap. 7 · Organizarea datelor și rezolvarea de probleme */
export const CAP7: LectieTeorie[] = [
  {
    lectie: "c2-l43",
    rezumat: "Rezolvăm probleme cu o operație până la 1000, inclusiv cele de comparație: „cu atât mai mult” și „cu atât mai puțin”.",
    obiective: ["să alegi operația potrivită", "să rezolvi probleme „cu … mai mult / mai puțin”", "să scrii răspunsul complet"],
    descopera: {
      text: ["Ana a strâns 240 de timbre. Vlad a strâns cu 150 mai multe. Desenăm bara Anei și pentru Vlad o bară la fel de lungă, plus o bucată de 150. Vlad are 240 + 150 = 390 de timbre."],
      vizual: { m: { tip: "bara", comparatie: true, parti: [{ eticheta: "Ana", valoare: 240 }, { eticheta: "Vlad", valoare: null }, { eticheta: "cu 150 mai mult", valoare: 150, culoare: "#2e9e5b" }], total: null } },
    },
    sectiuni: [
      { titlu: "1. Cei 4 pași", text: ["Rezolvăm orice problemă la fel."], pasi: PASI_PROBLEMA },
      { titlu: "2. „Cu … mai mult” și „cu … mai puțin”", text: ["„cu 150 mai mult” → adunăm 150. „cu 80 mai puțin” → scădem 80."], regula: "Desenul cu două bare arată imediat cine are mai mult." },
      { titlu: "3. „Cu cât mai mult?”", text: ["Când întrebăm „cu cât are mai mult Vlad decât Ana?”, căutăm diferența: 390 − 240 = 150."] },
    ],
    exemple: [
      { enunt: "O carte are 128 de pagini, alta cu 45 mai puține. Câte pagini are a doua carte?", pasi: ["„cu 45 mai puține” → scad.", "128 − 45 = 83"], raspuns: "83 de pagini" },
      { enunt: "Un tricou costă 46 de lei, o geacă 210 lei. Cu cât costă mai mult geaca?", pasi: ["Caut diferența.", "210 − 46 = 164"], raspuns: "cu 164 de lei" },
    ],
    deRetinut: ["„cu … mai mult” → +; „cu … mai puțin” → −; „cu cât mai mult?” → diferența."],
    greseli: [{ greseala: "„Cu 45 mai puține” → adună, pentru că vede „mai”.", sfat: "Desenați barele: care e mai scurtă?" }],
    jocAcasa: [{ titlu: "Cine are mai mult?", materiale: "nasturi", cum: "Fiecare ia nasturi. Comparați: cu câți are unul mai mult decât celălalt?" }],
    profesori: {
      cumPredam: ["Modelul bară de comparație (două bare, diferența marcată) elimină confuzia „mai” = adunare.", "Discutați aceeași situație în 3 variante: aflăm cantitatea mare, cantitatea mică, diferența."],
      intrebari: ["Cine are mai mult? Cum arată pe desen?", "Ce reprezintă bucata verde?"],
      verificare: ["Rezolvă 3 probleme de comparație cu desen."],
      diferentiere: ["**Sprijin:** bare pre-desenate.", "**Extindere:** probleme inventate după un desen dat."],
      materiale: ["benzi de hârtie", "fișe cu probleme"],
    },
  },
  {
    lectie: "c2-l44",
    rezumat: "Rezolvăm probleme cu două operații: găsim întrebarea ajutătoare și rezolvăm pas cu pas.",
    obiective: ["să găsești întrebarea ajutătoare", "să rezolvi problema în doi pași", "să scrii rezolvarea și ca exercițiu"],
    descopera: {
      text: ["Pe un raft sunt 126 de cărți, pe al doilea cu 48 mai multe. Câte cărți sunt pe ambele rafturi? Nu putem afla totalul până nu știm câte sunt pe al doilea raft. Asta e **întrebarea ajutătoare**!"],
      vizual: { m: { tip: "bara", parti: [{ eticheta: "raftul 1", valoare: 126 }, { eticheta: "raftul 2", valoare: null }], total: null } },
    },
    sectiuni: [
      { titlu: "1. Întrebarea ajutătoare", text: ["Întrebăm: „Ce trebuie să aflu mai întâi?”. Aici: câte cărți sunt pe raftul al doilea?"], pasi: ["Câte cărți sunt pe raftul al doilea? 126 + 48 = 174", "Câte cărți sunt pe ambele rafturi? 126 + 174 = 300"] },
      { titlu: "2. Scrierea ca exercițiu", text: ["Putem scrie toată rezolvarea într-un singur exercițiu: 126 + (126 + 48) = 300."], regula: "Fiecare pas are o întrebare și un răspuns." },
    ],
    exemple: [
      { enunt: "Maria are 100 de lei. Cumpără 3 cărți a câte 18 lei. Câți lei îi rămân?", pasi: ["Cât costă cărțile? 3 × 18 = 54", "Câți lei rămân? 100 − 54 = 46"], raspuns: "46 de lei" },
      { enunt: "Într-o livadă sunt 145 de meri și cu 38 mai puțini peri. Câți pomi sunt în total?", pasi: ["Câți peri? 145 − 38 = 107", "Câți pomi? 145 + 107 = 252"], raspuns: "252 de pomi" },
    ],
    deRetinut: ["Întâi întrebarea ajutătoare, apoi întrebarea problemei."],
    greseli: [{ greseala: "Răspunde la întrebarea ajutătoare și se oprește.", sfat: "Recitiți întrebarea problemei la final: ați răspuns la ea?" }],
    jocAcasa: [{ titlu: "Lista de cumpărături", materiale: "un pliant", cum: "Alegeți 2 produse și un buget. Copilul calculează totalul și cât rămâne din buget." }],
    profesori: {
      cumPredam: ["Rezolvarea pe pași cu întrebare + răspuns la fiecare pas; modelul bară arată ce lipsește.", "Pornim de la o problemă cu o operație și o „prelungim” cu încă o întrebare."],
      intrebari: ["Ce trebuie să afli mai întâi?", "Ai răspuns la întrebarea problemei?"],
      verificare: ["Rezolvă 2 probleme cu plan (întrebări) și exercițiu."],
      diferentiere: ["**Sprijin:** întrebarea ajutătoare dată.", "**Extindere:** compunerea unei probleme cu două operații."],
      materiale: ["fișe cu probleme", "benzi pentru bare"],
    },
  },
  {
    lectie: "c2-l45",
    rezumat: "Metoda figurativă: desenăm problema cu segmente (bare) ca să o vedem și să o rezolvăm, chiar și pe cele „grele”.",
    obiective: ["să reprezinți o problemă cu segmente", "să rezolvi probleme de tipul „suma și diferența”", "să rezolvi probleme „de mers invers” cu desen"],
    descopera: {
      text: ["Suma a două numere este 90. Unul este cu 18 mai mare decât celălalt. Desenăm două segmente: unul mic și unul cu 18 mai lung. Dacă tăiem bucata de 18, rămân două segmente egale: 90 − 18 = 72, iar 72 : 2 = 36. Numerele sunt 36 și 36 + 18 = 54."],
      vizual: { m: { tip: "bara", comparatie: true, parti: [{ eticheta: "nr. mic", valoare: 36 }, { eticheta: "nr. mare", valoare: null }, { eticheta: "cu 18 mai mult", valoare: 18, culoare: "#2e9e5b" }], total: null } },
    },
    sectiuni: [
      { titlu: "1. Suma și diferența", text: ["Scoatem diferența din sumă ca să obținem părți egale, apoi împărțim."], pasi: ["sumă − diferență = de 2 ori numărul mic", "numărul mic = rezultatul : 2", "numărul mare = numărul mic + diferența", "proba: suma lor"] },
      { titlu: "2. Mersul invers", text: ["„Mă gândesc la un număr. Îi adun 48, scad 27 și obțin 100.” Pornim de la sfârșit și facem operațiile inverse: 100 + 27 = 127, 127 − 48 = 79."], regula: "La mersul invers: + devine −, − devine +, în ordine inversă." },
    ],
    exemple: [
      { enunt: "Doi frați au împreună 40 de bile. Unul are cu 4 mai multe. Câte are fiecare?", pasi: ["40 − 4 = 36", "36 : 2 = 18 (fratele mic)", "18 + 4 = 22 (fratele mare)", "Proba: 18 + 22 = 40"], raspuns: "18 și 22 de bile" },
      { enunt: "Tudor avea câteva cartonașe. A dat 36, apoi a primit 58 și acum are 125. Câte avea la început?", pasi: ["Mers invers: 125 − 58 = 67", "67 + 36 = 103"], raspuns: "103 cartonașe" },
    ],
    deRetinut: ["Desenul face problema „vizibilă”.", "Suma și diferența: scoatem diferența, apoi împărțim la 2."],
    greseli: [{ greseala: "Împarte suma la 2 fără să scoată diferența.", sfat: "Desenați segmentele: sunt egale? Nu! Întâi tăiem bucata în plus." }],
    jocAcasa: [{ titlu: "Ghicitoarea numerelor", materiale: "nimic", cum: "„Mă gândesc la un număr, îi adun 10, scad 3 și obțin 20.” Copilul află numărul mergând invers." }],
    profesori: {
      cumPredam: ["Metoda figurativă (modelul bară Singapore) este nucleul programului „Mate cu Sens”: o folosim la toate tipurile de probleme.", "Desenul se face înainte de calcul; copilul trebuie să poată povesti problema privind desenul.", "Problemele de acest tip pregătesc metodele aritmetice din clasele III–V."],
      intrebari: ["Ce reprezintă fiecare segment?", "Ce faci ca segmentele să devină egale?"],
      verificare: ["Desenează și rezolvă o problemă de sumă și diferență și una de mers invers."],
      diferentiere: ["**Sprijin:** numere mici, segmente pre-desenate.", "**Extindere:** trei numere („unul cu 5 mai mare, altul cu 3 mai mic”)."],
      materiale: ["benzi de hârtie de lungimi diferite", "fișe cu probleme logice"],
    },
  },
  {
    lectie: "c2-l46",
    rezumat: "Probleme logice și de perspicacitate: gândim, încercăm, verificăm.",
    obiective: ["să rezolvi probleme de logică prin încercare și verificare", "să găsești numere cu proprietăți date", "să explici cum ai gândit"],
    descopera: { text: ["Într-o curte sunt găini și iepuri: 5 capete și 14 picioare. Câți iepuri sunt? Presupunem că toate sunt găini: 5 × 2 = 10 picioare. Lipsesc 14 − 10 = 4 picioare. Fiecare iepure are cu 2 picioare mai mult: 4 : 2 = 2 iepuri."] },
    sectiuni: [
      { titlu: "1. Încerc și verific", text: ["Facem o presupunere, verificăm și corectăm. Scriem încercările într-un tabel ca să nu ne pierdem."] },
      { titlu: "2. Ordonăm informațiile", text: ["„Ana are mai multe decât Vlad. Mara are mai puține decât Vlad.” Le punem pe o linie: Mara < Vlad < Ana."] },
    ],
    exemple: [{ enunt: "Găsește cel mai mare număr de trei cifre cu suma cifrelor 6.", pasi: ["Cifra sutelor cât mai mare: 6.", "Celelalte: 0 și 0."], raspuns: "600" }],
    deRetinut: ["La logică: încerc, verific, explic."],
    greseli: [{ greseala: "Ghicește fără să verifice.", sfat: "Fiecare răspuns se verifică cu datele problemei." }],
    jocAcasa: [{ titlu: "Puzzle-ul zilei", materiale: "o problemă pe zi", cum: "Câte o problemă de logică la micul dejun; copilul explică cum a gândit." }],
    profesori: {
      cumPredam: ["Lăsați timp de gândire individuală, apoi discuții în perechi: copiii își explică strategiile.", "Problemele tip Cangurul / Euclid se pot folosi ca „provocarea săptămânii”."],
      intrebari: ["Ce ai încercat întâi?", "Cum știi că răspunsul e corect?"],
      verificare: ["Explică oral o rezolvare."],
      diferentiere: ["**Sprijin:** materiale concrete pentru încercări.", "**Extindere:** probleme de concurs."],
      materiale: ["fișe de logică", "jetoane"],
    },
  },
  {
    lectie: "c2-l47",
    rezumat: "Organizăm datele în tabele și pictograme și citim informațiile din ele.",
    obiective: ["să citești un tabel", "să citești o pictogramă (un simbol poate valora mai multe obiecte)", "să răspunzi la întrebări folosind datele"],
    descopera: {
      text: ["Clasa a votat fructul preferat. Am notat voturile într-un tabel: acum vedem dintr-o privire ce fruct a câștigat."],
      vizual: { m: { tip: "tabel", titlu: "Fructul preferat", coloane: ["Fructul", "Voturi"], randuri: [["mere", 8], ["banane", 5], ["căpșuni", 11], ["portocale", 4]] } },
    },
    sectiuni: [
      { titlu: "1. Tabelul", text: ["Un tabel are rânduri și coloane. Pe fiecare rând citim un lucru și numărul lui."] },
      { titlu: "2. Pictograma", text: ["În pictogramă desenăm simboluri. Atenție la legendă: un simbol poate însemna 2, 5 sau 10 obiecte!"], vizual: { m: { tip: "grafic", titlu: "Cărți citite", bare: [{ eticheta: "Ana", valoare: 6 }, { eticheta: "Vlad", valoare: 4 }, { eticheta: "Mara", valoare: 8 }], pas: 2, pictograma: { simbol: "📘", valoare: 2 } }, legenda: "un 📘 = 2 cărți" } },
    ],
    exemple: [
      { enunt: "Câte voturi au primit căpșunile și merele împreună?", pasi: ["11 + 8 = 19"], raspuns: "19 voturi" },
      { enunt: "Cu câte voturi au primit căpșunile mai mult decât bananele?", pasi: ["11 − 5 = 6"], raspuns: "cu 6 voturi" },
    ],
    deRetinut: ["Citește titlul și legenda înainte de toate."],
    greseli: [{ greseala: "La pictogramă numără simbolurile, ignorând legenda.", sfat: "Scrieți valoarea lângă fiecare simbol." }],
    jocAcasa: [{ titlu: "Sondajul familiei", materiale: "o foaie", cum: "Întrebați rudele care e culoarea preferată și faceți un tabel și o pictogramă." }],
    profesori: {
      cumPredam: ["Datele vin de la copii (votul clasei, vremea săptămânii): așa au sens.", "Construim întâi pictograma cu obiecte reale, apoi desenată."],
      intrebari: ["Ce ne spune tabelul?", "Cât valorează un simbol?"],
      verificare: ["Răspunde la 4 întrebări despre un tabel și o pictogramă."],
      diferentiere: ["**Sprijin:** un simbol = 1 obiect.", "**Extindere:** construiește singur pictograma dintr-un tabel."],
      materiale: ["tabla clasei", "abțibilduri pentru pictograme"],
    },
  },
  {
    lectie: "c2-l48",
    rezumat: "Citim graficele cu bare: cine are cel mai mult, cel mai puțin, cu cât mai mult.",
    obiective: ["să citești valoarea unei bare", "să compari barele", "să calculezi diferențe și totaluri din grafic"],
    descopera: {
      text: ["Graficul arată câte pagini a citit Ioana în fiecare zi. Bara cea mai înaltă arată ziua în care a citit cel mai mult."],
      vizual: { m: { tip: "grafic", titlu: "Pagini citite", bare: [{ eticheta: "luni", valoare: 10 }, { eticheta: "marți", valoare: 25 }, { eticheta: "miercuri", valoare: 15 }, { eticheta: "joi", valoare: 20 }], pas: 5 } },
    },
    sectiuni: [
      { titlu: "1. Citim o bară", text: ["Urmărim vârful barei spre stânga, până la axa cu numere."], regula: "Verifică din cât în cât cresc numerele de pe axă (pasul)." },
      { titlu: "2. Comparăm", text: ["Cea mai înaltă bară = cel mai mult. Diferența dintre două bare o aflăm prin scădere."] },
    ],
    exemple: [
      { enunt: "Cu câte pagini a citit Ioana mai mult marți decât luni?", pasi: ["25 − 10 = 15"], raspuns: "cu 15 pagini" },
      { enunt: "Câte pagini a citit în total?", pasi: ["10 + 25 + 15 + 20 = 70"], raspuns: "70 de pagini" },
    ],
    deRetinut: ["Pasul axei contează!"],
    greseli: [{ greseala: "Citește bara greșit când pasul este 5.", sfat: "Numărați din 5 în 5 pe axă înainte de a citi." }],
    jocAcasa: [{ titlu: "Graficul vremii", materiale: "hârtie cu pătrățele", cum: "Notați o săptămână temperatura de la prânz și desenați un grafic cu bare." }],
    profesori: {
      cumPredam: ["Construim un grafic cu bare din cuburi (fiecare cub = 1 vot), apoi îl desenăm.", "Legătura cu pictograma: barele sunt pictograme „lipite”."],
      intrebari: ["Ce arată bara cea mai scurtă?", "Cum afli diferența?"],
      verificare: ["Răspunde la 4 întrebări despre un grafic cu pas 2 sau 5."],
      diferentiere: ["**Sprijin:** pas 1.", "**Extindere:** desenează graficul dintr-un tabel."],
      materiale: ["cuburi lego", "hârtie cu pătrățele"],
    },
  },
  {
    lectie: "c2-l49",
    rezumat: "Recapitulăm strategiile de rezolvare a problemelor: cei 4 pași, modelul bară, întrebarea ajutătoare, mersul invers.",
    obiective: ["să verifici ce știi despre rezolvarea problemelor"],
    descopera: { text: ["Un bun rezolvitor de probleme are o „cutie cu unelte”: desenul, întrebarea ajutătoare, mersul invers, încercarea și verificarea."] },
    sectiuni: [{ titlu: "Ce recapitulăm", text: ["Problemele cu una și două operații.", "„cu … mai mult/mai puțin” și „de … ori”.", "Metoda figurativă și mersul invers.", "Citirea datelor din tabele și grafice."], pasi: PASI_PROBLEMA }],
    exemple: [{ enunt: "Ana are 35 de lei. Vlad are de 2 ori mai mulți. Câți lei au împreună?", pasi: ["Vlad: 2 × 35 = 70", "Împreună: 35 + 70 = 105"], raspuns: "105 lei" }],
    deRetinut: ["Desenez, întreb, calculez, verific."],
    greseli: [{ greseala: "Sare peste desen la problemele „ușoare”.", sfat: "Desenul durează 30 de secunde și previne greșelile." }],
    jocAcasa: [{ titlu: "Problema inventată", materiale: "hârtie", cum: "Copilul inventează o problemă pentru părinte și verifică rezolvarea." }],
    profesori: {
      cumPredam: ["Testul formativ Cap. 7 și testul final al clasei a II-a."],
      intrebari: ["Ce unealtă folosești la problema asta?"],
      verificare: ["Testul formativ Cap. 7."],
      diferentiere: ["**Sprijin:** cei 4 pași afișați.", "**Extindere:** probleme de concurs."],
      materiale: ["testul formativ Cap. 7", "testul final"],
    },
    recapituleaza: ["c2-l43", "c2-l44", "c2-l45", "c2-l46", "c2-l47", "c2-l48"],
  },
];
