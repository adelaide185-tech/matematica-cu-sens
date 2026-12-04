import type { LectieTeorie } from "@/domeniu/teorie";

const MAT_PB = ["obiecte pentru dramatizare", "fâșii de hârtie colorată (modelul în bare)", "cartonașe „Ce știu? / Ce caut?”", "imagini-poveste"];

/** Cap. 5 · Probleme */
export const CAP5: LectieTeorie[] = [
  {
    lectie: "c1-l33",
    rezumat: "O problemă are **date** (ce știm) și o **întrebare** (ce căutăm). Alegem operația, calculăm și scriem răspunsul.",
    obiective: ["să găsești datele și întrebarea", "să alegi între adunare și scădere", "să scrii răspunsul cu o propoziție"],
    descopera: {
      text: ["„Pe lac sunt 6 rațe. Mai vin 3. Câte rațe sunt acum pe lac?” Ce știm? 6 rațe și încă 3. Ce căutăm? Câte sunt în total. Operația: adunare, 6 + 3 = 9."],
    },
    sectiuni: [
      {
        titlu: "1. Patru pași",
        text: ["Citim problema de două ori și ne punem patru întrebări."],
        pasi: ["Ce știu? (datele)", "Ce caut? (întrebarea)", "Ce operație fac?", "Calculez și scriu răspunsul cu o propoziție."],
        regula: "Răspunsul se scrie cu o propoziție: „Pe lac sunt 9 rațe.”",
      },
      {
        titlu: "2. Adunare sau scădere?",
        text: ["Când **se adaugă** sau **se pun împreună** → adunare. Când **se ia**, **se pierde**, **se mănâncă** sau **rămâne** → scădere."],
      },
    ],
    exemple: [
      { enunt: "Ana avea 15 bomboane. A mâncat 4. Câte bomboane i-au rămas?", pasi: ["Știm: 15 și a mâncat 4.", "Căutăm: câte au rămas → scădere.", "15 − 4 = 11"], raspuns: "I-au rămas 11 bomboane." },
      { enunt: "În clasă sunt 12 fete și 13 băieți. Câți copii sunt?", pasi: ["Împreună → adunare.", "12 + 13 = 25"], raspuns: "Sunt 25 de copii." },
    ],
    deRetinut: ["Date + întrebare.", "Se adaugă → +; se ia, rămâne → −.", "Răspuns cu propoziție."],
    greseli: [{ greseala: "Adună toate numerele din problemă, indiferent de întrebare.", sfat: "Dramatizați problema cu obiecte: copilul vede ce se întâmplă." }],
    jocAcasa: [{ titlu: "Poveștile din bucătărie", materiale: "fructe", cum: "Părintele inventează o problemă cu fructele de pe masă; copilul o rezolvă mutând fructele, apoi inventează el una." }],
    profesori: {
      cumPredam: [
        "**Concret:** dramatizare cu obiecte și copii.",
        "**Desen:** desenul problemei; apoi modelul în bare.",
        "**Simbol:** calculul și răspunsul scris.",
        "Programa clasei I: probleme care se rezolvă printr-o operație, cu suport intuitiv.",
      ],
      intrebari: ["Ce știm?", "Ce căutăm?", "Cum ți-ai dat seama ce operație faci?"],
      verificare: ["Copilul subliniază datele cu o culoare și întrebarea cu alta, apoi rezolvă."],
      diferentiere: ["**Sprijin:** probleme cu imagini, numere până la 10.", "**Extindere:** problema fără întrebare: copilul pune întrebarea."],
      materiale: MAT_PB,
    },
  },
  {
    lectie: "c1-l34",
    rezumat: "Desenăm problema cu **bare**: întregul este bara lungă, părțile sunt bucăți din ea (metoda Singapore).",
    obiective: ["să reprezinți o problemă cu bare", "să găsești în desen ce lipsește", "să alegi operația din desen"],
    descopera: {
      text: ["„Radu are 14 mașinuțe. 6 sunt roșii, restul albastre. Câte sunt albastre?” Desenăm o bară lungă: 14. O bucată este 6 (roșii). Bucata cealaltă, cu „?”, sunt cele albastre."],
      vizual: { m: { tip: "bara", parti: [{ eticheta: "roșii", valoare: 6 }, { eticheta: "albastre", valoare: null }], total: 14 }, legenda: "14 − 6 = 8" },
    },
    sectiuni: [
      {
        titlu: "1. Parte, parte, întreg",
        text: ["Când știm ambele părți, întregul se află prin adunare. Când știm întregul și o parte, partea care lipsește se află prin scădere."],
        regula: "Lipsește întregul → +. Lipsește o parte → −.",
      },
      {
        titlu: "2. Cum desenăm",
        text: ["Bara nu trebuie măsurată cu rigla: o parte mai mare se desenează puțin mai lungă. Scriem numerele pe bare și „?” unde lipsește."],
        pasi: ["Desenează întregul.", "Împarte-l în părți.", "Scrie numerele cunoscute.", "Pune „?” și alege operația."],
      },
    ],
    exemple: [
      { enunt: "Pe un raft sunt 9 cărți, pe altul 7. Câte cărți sunt în total?", vizual: { m: { tip: "bara", parti: [{ eticheta: "raftul 1", valoare: 9 }, { eticheta: "raftul 2", valoare: 7 }], total: null } }, pasi: ["Lipsește întregul.", "9 + 7 = 16"], raspuns: "Sunt 16 cărți." },
      { enunt: "Într-o cutie sunt 20 de creioane; 12 sunt ascuțite. Câte nu sunt ascuțite?", pasi: ["Lipsește o parte.", "20 − 12 = 8"], raspuns: "8 creioane nu sunt ascuțite." },
    ],
    deRetinut: ["Bara = întregul; bucățile = părțile.", "Semnul „?” arată ce căutăm."],
    greseli: [{ greseala: "Desenează două bare separate și le adună mereu.", sfat: "Întrebați: „Cele 6 roșii sunt o parte din cele 14?” — atunci stau în aceeași bară." }],
    jocAcasa: [{ titlu: "Benzile de hârtie", materiale: "fâșii de hârtie, foarfecă", cum: "Copilul taie o fâșie pentru întreg și o rupe în două părți, scriind numerele pe ele." }],
    profesori: {
      cumPredam: [
        "**Concret:** obiecte puse în linie, apoi încercuite ca o bară.",
        "**Desen:** modelul în bare (Singapore) parte–parte–întreg.",
        "**Simbol:** calculul ales din desen.",
      ],
      intrebari: ["Unde e întregul în desen?", "Ce parte lipsește?"],
      verificare: ["Copilul desenează bara pentru 3 probleme înainte de a calcula."],
      diferentiere: ["**Sprijin:** bara gata desenată, copilul doar scrie numerele.", "**Extindere:** inventează o problemă pornind de la o bară."],
      materiale: MAT_PB,
    },
  },
  {
    lectie: "c1-l35",
    rezumat: "„**Cu 3 mai mult**” înseamnă că adunăm 3; „**cu 3 mai puțin**” înseamnă că scădem 3.",
    obiective: ["să înțelegi „cu … mai mult/mai puțin”", "să desenezi comparația cu două bare", "să rezolvi probleme de comparare"],
    descopera: {
      text: ["Maria are 8 baloane. Ioan are cu 3 mai multe decât ea. Câte baloane are Ioan? Are tot cât Maria (8) și încă 3: 8 + 3 = 11."],
      vizual: { m: { tip: "bara", comparatie: true, parti: [{ eticheta: "Maria", valoare: 8 }, { eticheta: "Ioan", valoare: null }, { eticheta: "cu 3 mai mult", valoare: 3, culoare: "#2e9e5b" }], total: null }, legenda: "8 + 3 = 11" },
    },
    sectiuni: [
      {
        titlu: "1. Două bare una sub alta",
        text: ["Desenăm bara pentru primul copil și, dedesubt, bara celuilalt: mai lungă (mai mult) sau mai scurtă (mai puțin)."],
        regula: "„Cu … mai mult” → adunare. „Cu … mai puțin” → scădere.",
      },
      {
        titlu: "2. Atenție la cine are mai mult",
        text: ["Citim cu atenție: „Ana are 12 nuci, cu 4 mai multe decât Dan.” Aici Dan are mai puține: 12 − 4 = 8."],
      },
    ],
    exemple: [
      { enunt: "Un pix costă 9 lei. Un caiet costă cu 5 lei mai puțin. Cât costă caietul?", pasi: ["Cu mai puțin → scădere.", "9 − 5 = 4"], raspuns: "Caietul costă 4 lei." },
      { enunt: "Pe un raft sunt 15 cărți, pe altul cu 6 mai multe. Câte cărți sunt pe al doilea raft?", pasi: ["15 + 6 = 21"], raspuns: "21 de cărți." },
    ],
    deRetinut: ["Mai mult → +, mai puțin → −.", "Desenăm două bare comparate."],
    greseli: [{ greseala: "Pune automat „+” la orice „mai mult”, chiar dacă se cere cel cu mai puțin.", sfat: "Desenați: cine are bara mai lungă?" }],
    jocAcasa: [{ titlu: "Turnurile", materiale: "cuburi Lego", cum: "Copilul construiește un turn de 6 cuburi și apoi unul „cu 3 mai înalt” și unul „cu 2 mai scund”." }],
    profesori: {
      cumPredam: [
        "**Concret:** turnuri de cuburi comparate, puse alături.",
        "**Desen:** modelul în bare de comparare (două bare și diferența).",
        "**Simbol:** calculul ales din desen.",
      ],
      intrebari: ["Cine are mai mult?", "Cât e diferența?"],
      verificare: ["Copilul rezolvă 4 probleme de comparare, desenând barele."],
      diferentiere: ["**Sprijin:** turnuri reale.", "**Extindere:** „Cu cât are Ioan mai mult?” (aflarea diferenței)."],
      materiale: MAT_PB,
    },
  },
  {
    lectie: "c1-l36",
    rezumat: "Unele probleme au **doi pași**: întâi aflăm ceva ajutător, apoi răspundem la întrebare.",
    obiective: ["să recunoști că o problemă are doi pași", "să pui întrebarea ajutătoare", "să rezolvi problema pas cu pas"],
    descopera: {
      text: ["„Tudor are 6 bile. Sofia are cu 2 mai multe. Câte bile au împreună?” Întâi aflăm câte are Sofia: 6 + 2 = 8. Apoi împreună: 6 + 8 = 14."],
    },
    sectiuni: [
      {
        titlu: "1. Întrebarea ajutătoare",
        text: ["Ne întrebăm: ce trebuie să aflu întâi ca să pot răspunde? Aceasta este întrebarea ajutătoare."],
        pasi: ["Ce caut la final?", "Ce îmi lipsește pentru asta?", "Pasul 1: aflu ce lipsește.", "Pasul 2: răspund la întrebare."],
        regula: "Doi pași = două calcule.",
      },
    ],
    exemple: [
      { enunt: "Erau 10 vrăbii. Au venit 5, apoi au plecat 7. Câte au rămas?", pasi: ["Pasul 1: 10 + 5 = 15", "Pasul 2: 15 − 7 = 8"], raspuns: "Au rămas 8 vrăbii." },
    ],
    deRetinut: ["Întrebarea ajutătoare.", "Scriem fiecare pas separat."],
    greseli: [{ greseala: "Se oprește după primul pas.", sfat: "Recitiți întrebarea: am răspuns la ea?" }],
    jocAcasa: [{ titlu: "Autobuzul", materiale: "jucării pe post de pasageri", cum: "La fiecare stație urcă și coboară pasageri; copilul ține socoteala." }],
    profesori: {
      cumPredam: [
        "**Concret:** dramatizare în doi pași.",
        "**Desen:** bare cu două etape.",
        "**Simbol:** calcule separate, numerotate.",
        "Extindere (Nivel 2): programa clasei I cere probleme cu o operație; acestea pregătesc clasa a II-a.",
      ],
      intrebari: ["Ce afli întâi?", "De ce nu poți răspunde direct?"],
      verificare: ["Copilul scrie întrebarea ajutătoare la 2 probleme."],
      diferentiere: ["**Sprijin:** întrebarea ajutătoare dată.", "**Extindere:** probleme în trei pași."],
      materiale: MAT_PB,
    },
  },
  {
    lectie: "c1-l37",
    rezumat: "Inventăm probleme pornind de la un desen, de la un calcul sau de la o întrebare.",
    obiective: ["să compui o problemă după un desen", "să compui o problemă pentru un calcul dat", "să verifici problemele colegilor"],
    descopera: { text: ["Pornim de la 12 − 5. Ce poveste se potrivește? „Pe o creangă erau 12 mere. Au căzut 5. Câte mere au rămas pe creangă?”"] },
    sectiuni: [
      {
        titlu: "1. O problemă bună are",
        text: ["Personaje sau obiecte, numere (datele), o acțiune și o întrebare la final."],
        pasi: ["Alege obiectele.", "Spune ce se întâmplă (se adaugă / se ia).", "Pune întrebarea.", "Rezolv-o tu, ca să verifici."],
        regula: "Fără întrebare nu e problemă!",
      },
    ],
    exemple: [
      { enunt: "Compune o problemă pentru 7 + 8.", pasi: ["„Ana are 7 creioane, Mihai are 8. Câte creioane au împreună?”", "7 + 8 = 15"], raspuns: "Au 15 creioane." },
    ],
    deRetinut: ["Date + acțiune + întrebare.", "Verificăm rezolvând."],
    greseli: [{ greseala: "Uită întrebarea sau pune o întrebare la care nu se poate răspunde.", sfat: "Colegul încearcă să rezolve: dacă nu poate, problema trebuie completată." }],
    jocAcasa: [{ titlu: "Povestea zilei", materiale: "—", cum: "Seara, copilul inventează o problemă despre ziua lui; părintele o rezolvă (uneori greșit, ca să corecteze copilul)." }],
    profesori: {
      cumPredam: [
        "**Concret:** obiecte din clasă ca personaje.",
        "**Desen:** imagini fără text, din care copiii fac probleme.",
        "**Simbol:** problema scrisă și calculul ei.",
      ],
      intrebari: ["Ce operație se potrivește poveștii?", "Poate fi rezolvată problema colegului?"],
      verificare: ["Copilul compune o problemă de adunare și una de scădere."],
      diferentiere: ["**Sprijin:** șabloane cu spații libere.", "**Extindere:** problemă cu „cu … mai mult”."],
      materiale: MAT_PB,
    },
  },
];
