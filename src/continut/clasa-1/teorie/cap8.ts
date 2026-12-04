import type { LectieTeorie } from "@/domeniu/teorie";

const MAT_DATE = ["obiecte de sortat (nasturi, creioane colorate)", "tabele desenate pe flipchart", "abțibilduri pentru pictograme", "liste de întrebări pentru mici sondaje"];

/** Cap. 8 · Organizarea datelor */
export const CAP8: LectieTeorie[] = [
  {
    lectie: "c1-l48",
    rezumat: "Sortăm obiecte după o regulă, le numărăm și scriem rezultatele într-un **tabel**.",
    obiective: ["să sortezi obiecte după culoare, formă sau mărime", "să completezi un tabel simplu", "să citești un tabel și să răspunzi la întrebări"],
    descopera: {
      text: ["În cutia de creioane sunt creioane roșii, albastre și verzi. Le punem pe grupe și le numărăm. Scriem într-un tabel: roșii 5, albastre 3, verzi 4."],
      vizual: { m: { tip: "tabel", titlu: "Creioanele din cutie", coloane: ["Culoarea", "Câte sunt"], randuri: [["roșii", 5], ["albastre", 3], ["verzi", 4]] } },
    },
    sectiuni: [
      {
        titlu: "1. Sortăm",
        text: ["Alegem o regulă (culoarea, forma, mărimea) și punem împreună obiectele care o respectă. Fiecare obiect intră într-o singură grupă."],
      },
      {
        titlu: "2. Tabelul",
        text: ["Tabelul are rânduri și coloane. Într-o coloană scriem grupa, în cealaltă câte obiecte are."],
        pasi: ["Citește titlul tabelului.", "Găsește rândul potrivit.", "Citește numărul din coloana a doua."],
        regula: "Tabelul ne arată dintr-o privire câte sunt în fiecare grupă.",
      },
    ],
    exemple: [
      { enunt: "Câte creioane sunt în total (tabelul de mai sus)?", pasi: ["5 + 3 + 4 = 12"], raspuns: "12 creioane" },
      { enunt: "Cu câte sunt mai multe creioane roșii decât albastre?", pasi: ["5 − 3 = 2"], raspuns: "cu 2" },
    ],
    deRetinut: ["Sortăm după o regulă.", "Tabelul: grupa și câte sunt."],
    greseli: [{ greseala: "Pune același obiect în două grupe sau sare peste unul.", sfat: "Mutați fiecare obiect în grupa lui după ce l-ați numărat." }],
    jocAcasa: [{ titlu: "Sondajul familiei", materiale: "o foaie", cum: "Copilul întreabă membrii familiei ce fruct preferă și face un tabel cu rezultatele." }],
    profesori: {
      cumPredam: [
        "**Concret:** sortare reală pe bancă, cu cercuri de sfoară.",
        "**Desen:** tabel pe flipchart completat împreună.",
        "**Simbol:** citirea tabelului și întrebări cu calcule.",
      ],
      intrebari: ["După ce regulă am sortat?", "Ce grupă are cele mai multe obiecte?"],
      verificare: ["Copilul completează un tabel după o sortare și răspunde la 3 întrebări."],
      diferentiere: ["**Sprijin:** două grupe.", "**Extindere:** sortare după două criterii (culoare și formă)."],
      materiale: MAT_DATE,
    },
  },
  {
    lectie: "c1-l49",
    rezumat: "O **pictogramă** arată datele prin desene: fiecare simbol înseamnă un obiect.",
    obiective: ["să citești o pictogramă", "să construiești o pictogramă dintr-un tabel", "să compari grupele"],
    descopera: {
      text: ["Copiii votează fructul preferat. Pentru fiecare vot desenăm un măr, o banană sau o portocală, în rânduri. Rândul cel mai lung arată fructul preferat."],
      vizual: { m: { tip: "grafic", titlu: "Fructul preferat", bare: [{ eticheta: "mere", valoare: 5 }, { eticheta: "banane", valoare: 3 }, { eticheta: "portocale", valoare: 4 }], pas: 1, pictograma: { simbol: "🍎", valoare: 1 } }, legenda: "un simbol = un vot" },
    },
    sectiuni: [
      {
        titlu: "1. Citim pictograma",
        text: ["Numărăm simbolurile de pe fiecare rând. Rândul cu mai multe simboluri arată grupa mai mare."],
        regula: "Un simbol = un obiect (sau un vot).",
      },
      {
        titlu: "2. Construim pictograma",
        text: ["Desenăm simbolurile la fel de mari și aliniate, câte unul pentru fiecare obiect din tabel."],
      },
    ],
    exemple: [
      { enunt: "Câți copii au votat în total (pictograma de mai sus)?", pasi: ["5 + 3 + 4 = 12"], raspuns: "12 copii" },
    ],
    deRetinut: ["Pictograma: desene în loc de numere.", "Simbolurile se aliniază ca să comparăm ușor."],
    greseli: [{ greseala: "Desenează simboluri de mărimi diferite și crede că rândul mai lung are mai multe.", sfat: "Folosiți pătrățelele caietului: un simbol într-un pătrățel." }],
    jocAcasa: [{ titlu: "Vremea săptămânii", materiale: "abțibilduri soare, nor, ploaie", cum: "În fiecare zi copilul lipește simbolul vremii; la final numără ce vreme a fost cel mai des." }],
    profesori: {
      cumPredam: [
        "**Concret:** „grafic viu”: copiii stau în rânduri după preferință.",
        "**Desen:** pictograma cu abțibilduri pe rețea.",
        "**Simbol:** legătura dintre pictogramă și tabel.",
      ],
      intrebari: ["Ce grupă are cele mai multe?", "Cu cât e mai mare un rând decât altul?"],
      verificare: ["Copilul transformă un tabel într-o pictogramă și invers."],
      diferentiere: ["**Sprijin:** pictograme cu cel mult 5 simboluri pe rând.", "**Extindere:** un simbol = 2 obiecte."],
      materiale: MAT_DATE,
    },
  },
];
