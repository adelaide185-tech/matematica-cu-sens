import type { LectieTeorie } from "@/domeniu/teorie";

const MATERIALE_FRACTII = ["foi de hârtie de pliat", "discuri „pizza” din carton", "benzi de hârtie (fâșii egale)", "fructe, ciocolată cu pătrățele"];

/** Cap. 4 · Fracții: jumătatea și sfertul (introducerea s-a făcut la Cap. 3, lecția „Jumătatea și sfertul unui număr”) */
export const CAP4: LectieTeorie[] = [
  {
    lectie: "c2-l28",
    rezumat: "Când împărțim un întreg în 2 părți egale, fiecare parte este o jumătate, adică o doime. Se scrie ½.",
    obiective: ["să recunoști jumătatea unui întreg", "să știi că părțile trebuie să fie **egale**", "să citești și să scrii fracția ½"],
    descopera: {
      text: ["Mama taie un măr pentru tine și fratele tău. Dacă bucățile sunt egale, fiecare primește **o jumătate**. Dacă o bucată e mai mare, nu mai sunt jumătăți!"],
      vizual: { m: { tip: "fractie", forma: "cerc", parti: 2, colorate: 1 }, legenda: "½: o parte din două părți egale" },
    },
    sectiuni: [
      {
        titlu: "1. Părți egale",
        text: ["Un întreg (o pizza, o foaie, o ciocolată) se împarte în **2 părți egale**. Fiecare parte este o **jumătate** sau o **doime**."],
        regula: "Jumătăți înseamnă părți EGALE.",
      },
      {
        titlu: "2. Cum scriem: ½",
        text: ["Numărul de jos (2) spune în câte părți egale am împărțit întregul. Numărul de sus (1) spune câte părți luăm.", "Se citește „o doime” sau „o jumătate”."],
        vizual: { m: { tip: "fractie", forma: "dreptunghi", parti: 2, colorate: 1 } },
      },
      { titlu: "3. Două jumătăți fac un întreg", text: ["½ + ½ = întregul. Dacă mănânci ambele jumătăți, ai mâncat tot mărul."] },
    ],
    exemple: [
      { enunt: "Este colorată o jumătate din figură?", pasi: ["Figura e împărțită în 2 părți egale?", "Este colorată o parte?"], raspuns: "Da, dacă părțile sunt egale și o parte e colorată.", vizual: { m: { tip: "fractie", forma: "cerc", parti: 2, colorate: 1 } } },
    ],
    deRetinut: ["½ = o parte din 2 părți egale.", "Două jumătăți formează întregul."],
    greseli: [{ greseala: "Numește „jumătate” o bucată mai mare decât cealaltă.", sfat: "Suprapuneți bucățile: dacă nu se potrivesc, nu sunt jumătăți." }],
    jocAcasa: [{ titlu: "Pliază jumătatea", materiale: "foi de hârtie", cum: "Pliați o foaie în două părți egale în moduri diferite (pe lung, pe lat, pe diagonală). Toate sunt jumătăți!" }],
    profesori: {
      cumPredam: [
        "**Concret:** pliem hârtie, tăiem fructe, rupem ciocolata. Discutăm despre „corect” (egal) și „incorect”.",
        "**Desen:** figuri împărțite în 2 părți egale și neegale; copiii le sortează.",
        "**Simbol:** introducem scrierea ½ abia după ce sensul de „părți egale” e sigur.",
      ],
      intrebari: ["Sunt părțile egale? Cum verifici?", "Ce înseamnă 2 din ½?"],
      verificare: ["Colorează ½ în 3 figuri diferite; recunoaște o împărțire greșită."],
      diferentiere: ["**Sprijin:** pliere concretă.", "**Extindere:** „Cum poți împărți un pătrat în jumătăți în 3 feluri?”"],
      materiale: MATERIALE_FRACTII,
    },
  },
  {
    lectie: "c2-l29",
    rezumat: "Când împărțim un întreg în 4 părți egale, fiecare parte este un sfert, adică o pătrime. Se scrie ¼.",
    obiective: ["să recunoști sfertul unui întreg", "să scrii fracția ¼", "să știi că 4 sferturi formează întregul"],
    descopera: {
      text: ["O pizza se taie în 4 felii egale pentru 4 prieteni. Fiecare primește **un sfert**. Un sfert este jumătatea unei jumătăți!"],
      vizual: { m: { tip: "fractie", forma: "cerc", parti: 4, colorate: 1 }, legenda: "¼: o parte din patru părți egale" },
    },
    sectiuni: [
      { titlu: "1. Sfertul (pătrimea)", text: ["Împărțim întregul în **4 părți egale**. O parte este un sfert, scris ¼ și citit „o pătrime”."] },
      { titlu: "2. Mai multe sferturi", text: ["Dacă iau 2 felii din 4, am luat 2/4. Dacă iau 3 felii, am luat 3/4. 4/4 este toată pizza."], vizual: { m: { tip: "fractie", forma: "dreptunghi", parti: 4, colorate: 3 } } },
      { titlu: "3. Mai mare sau mai mic?", text: ["Un sfert este mai mic decât o jumătate: cu cât împărțim în mai multe părți, cu atât fiecare parte e mai mică."], regula: "¼ < ½" },
    ],
    exemple: [{ enunt: "Ce parte din dreptunghi e colorată?", pasi: ["Dreptunghiul are 4 părți egale.", "Sunt colorate 3 părți."], raspuns: "3/4", vizual: { m: { tip: "fractie", forma: "dreptunghi", parti: 4, colorate: 3 } } }],
    deRetinut: ["¼ = o parte din 4 părți egale.", "4 sferturi = întregul.", "¼ < ½."],
    greseli: [{ greseala: "Crede că ¼ > ½ „pentru că 4 > 2”.", sfat: "Comparați bucățile reale: o felie din 4 e mai mică decât o felie din 2." }],
    jocAcasa: [{ titlu: "Sandvișul în sferturi", materiale: "un sandviș sau o felie de pâine", cum: "Tăiați în 4 părți egale. Mâncați un sfert. Câte sferturi au rămas?" }],
    profesori: {
      cumPredam: ["Pliem foaia de două ori: întâi jumătăți, apoi sferturi. Copiii văd că sfertul este jumătatea jumătății.", "Comparăm ½ și ¼ fizic, suprapunând bucățile."],
      intrebari: ["Câte sferturi fac o jumătate?", "De ce ¼ e mai mic decât ½?"],
      verificare: ["Colorează ¼ și ¾ într-un dreptunghi; compară ½ cu ¼ folosind un desen."],
      diferentiere: ["**Sprijin:** pliere și decupare.", "**Extindere:** „Câte sferturi de oră are o oră?” (legătură cu ceasul)."],
      materiale: MATERIALE_FRACTII,
    },
  },
  {
    lectie: "c2-l30",
    rezumat: "O jumătate este la fel de mare ca două sferturi: ½ = 2/4. Le vedem cu benzi de fracții.",
    obiective: ["să arăți că ½ = 2/4 cu un desen", "să compari jumătăți și sferturi"],
    descopera: {
      text: ["Ai o ciocolată. Tu mănânci o jumătate. Sora ta își împarte jumătatea ei în 2 bucăți și mănâncă ambele bucăți, adică 2 sferturi. Ați mâncat la fel de mult!"],
      vizual: { m: { tip: "benzi", fractii: [[1, 2], [2, 4]] }, legenda: "½ și 2/4 au aceeași lungime" },
    },
    sectiuni: [
      { titlu: "1. Benzile de fracții", text: ["Punem una sub alta o bandă întreagă, o bandă tăiată în 2 și o bandă tăiată în 4. Jumătatea se potrivește exact peste 2 sferturi."], regula: "½ = 2/4 (fracții echivalente)" },
      { titlu: "2. Întregul", text: ["1 întreg = 2/2 = 4/4."] },
    ],
    exemple: [{ enunt: "Compară 2/4 cu ½.", pasi: ["Pe benzi au aceeași lungime."], raspuns: "2/4 = ½" }],
    deRetinut: ["½ = 2/4", "2/2 = 4/4 = un întreg"],
    greseli: [{ greseala: "Crede că 2/4 e mai mare pentru că are „mai multe bucăți”.", sfat: "Bucățile sunt mai mici! Comparați lungimea totală pe bandă." }],
    jocAcasa: [{ titlu: "Benzile mele", materiale: "3 fâșii de hârtie egale, foarfecă", cum: "Lăsați o fâșie întreagă, tăiați una în 2 și una în 4. Copilul arată că 2 sferturi acoperă o jumătate." }],
    profesori: {
      cumPredam: ["Benzile de fracții sunt modelul Singapore pentru echivalență; se folosesc și în clasele III–V.", "Lăsați copiii să descopere singuri suprapunând bucățile."],
      intrebari: ["Câte sferturi acoperă o jumătate?", "Ce s-ar întâmpla cu 8 bucăți?"],
      verificare: ["Desenează două benzi care arată ½ = 2/4."],
      diferentiere: ["**Sprijin:** benzi decupate.", "**Extindere:** ½ = ?/8 (cu benzi de opțimi)."],
      materiale: MATERIALE_FRACTII,
    },
  },
  {
    lectie: "c2-l31",
    rezumat: "Aflăm jumătatea și sfertul dintr-o mulțime de obiecte: împărțim obiectele în grupe egale.",
    obiective: ["să afli ½ și ¼ dintr-un număr de obiecte", "să legi fracția de împărțire"],
    descopera: {
      text: ["Pe masă sunt 12 cireșe. Le împărțim în 4 grupe egale: fiecare grupă are 3 cireșe. Un sfert din 12 cireșe înseamnă 3 cireșe."],
      vizual: { m: { tip: "grupe", grupe: 4, cate: 3, simbol: "🍒" } },
    },
    sectiuni: [
      { titlu: "1. ½ dintr-un număr", text: ["½ din 16 = 16 : 2 = 8. Împărțim obiectele în 2 grupe egale și luăm o grupă."] },
      { titlu: "2. ¼ dintr-un număr", text: ["¼ din 16 = 16 : 4 = 4. Împărțim în 4 grupe egale și luăm o grupă."], regula: "½ din n = n : 2; ¼ din n = n : 4" },
    ],
    exemple: [{ enunt: "Un sfert din cei 20 de elevi merg la cor. Câți elevi merg la cor?", pasi: ["20 : 4 = 5"], raspuns: "5 elevi" }],
    deRetinut: ["Fracția dintr-un număr = împărțirea numărului."],
    greseli: [{ greseala: "½ din 16 → 16 × 2.", sfat: "Jumătatea e mai mică decât numărul: împărțim." }],
    jocAcasa: [{ titlu: "Împărțim jucăriile", materiale: "mașinuțe sau cuburi", cum: "Câte jucării sunt jumătate din grămadă? Dar un sfert?" }],
    profesori: {
      cumPredam: ["Legați explicit de lecția „Jumătatea și sfertul unui număr” din Cap. 3.", "Folosiți întâi obiecte, apoi desen cu grupe încercuite, apoi scrierea „¼ din 12 = 12 : 4 = 3”."],
      intrebari: ["În câte grupe împarți? Câte iei?"],
      verificare: ["Află ½ și ¼ din 3 numere date, cu desen."],
      diferentiere: ["**Sprijin:** obiecte reale.", "**Extindere:** ¾ din 12 (3 grupe)."],
      materiale: ["jetoane", "cercuri pentru grupe"],
    },
  },
  {
    lectie: "c2-l32",
    rezumat: "Recapitulăm fracțiile: jumătatea și sfertul unui întreg și ale unui număr, ½ = 2/4.",
    obiective: ["să verifici ce știi despre fracții"],
    descopera: { text: ["Fracțiile sunt peste tot: o jumătate de oră, un sfert de pizza, jumătate de pâine."] },
    sectiuni: [{ titlu: "Ce recapitulăm", text: ["Jumătatea și sfertul unui întreg: părți egale.", "Scrierea ½, ¼, 2/4, 3/4.", "½ = 2/4.", "Jumătatea și sfertul unui număr."] }],
    exemple: [{ enunt: "½ din 14 = ?", pasi: ["14 : 2 = 7"], raspuns: "7" }],
    deRetinut: ["Părți egale! ½ = 2/4. Fracția dintr-un număr = împărțire."],
    greseli: [{ greseala: "Uită că părțile trebuie să fie egale.", sfat: "Verificați prin suprapunere." }],
    jocAcasa: [{ titlu: "Ceasul și fracțiile", materiale: "un ceas", cum: "Cât înseamnă o jumătate de oră? Dar un sfert de oră?" }],
    profesori: {
      cumPredam: ["Testul formativ Cap. 4."],
      intrebari: ["Unde întâlnești fracții acasă?"],
      verificare: ["Testul formativ Cap. 4."],
      diferentiere: ["**Sprijin:** pliere.", "**Extindere:** opțimi."],
      materiale: ["testul formativ Cap. 4"],
    },
    recapituleaza: ["c2-l28", "c2-l29", "c2-l30", "c2-l31"],
  },
];
