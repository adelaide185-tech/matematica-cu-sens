import type { LectieTeorie } from "@/domeniu/teorie";

/** Cap. 6 · Unități de măsură */
export const CAP6: LectieTeorie[] = [
  {
    lectie: "c2-l39",
    rezumat: "Măsurăm lungimea cu rigla și metrul. Cunoaștem metrul (m), decimetrul (dm) și centimetrul (cm).",
    obiective: ["să măsori cu rigla, pornind de la 0", "să cunoști unitățile m, dm, cm și legăturile dintre ele", "să alegi unitatea potrivită (creionul în cm, camera în m)"],
    descopera: {
      text: ["Câte palme are banca ta? Dar banca colegului, cu palma lui? Rezultatele diferă, pentru că palmele sunt diferite. De aceea oamenii au inventat **unități standard**: centimetrul și metrul, la fel peste tot."],
      vizual: { m: { tip: "rigla", start: 0, lungime: 9, unitate: "cm", obiect: "✏️" }, legenda: "creionul măsoară 9 cm" },
    },
    sectiuni: [
      { titlu: "1. Măsurăm corect cu rigla", text: ["Așezăm capătul obiectului exact la 0 (nu la marginea riglei!) și citim numărul de la celălalt capăt."], regula: "Pornim mereu de la 0." },
      { titlu: "2. Metrul, decimetrul, centimetrul", text: ["1 m = 10 dm; 1 dm = 10 cm; 1 m = 100 cm.", "Metrul (cât un pas mare de adult) e bun pentru camere și curți; centimetrul pentru creioane și caiete."] },
      { titlu: "3. Calcule cu lungimi", text: ["Adunăm și scădem lungimi exprimate în aceeași unitate: 45 cm + 30 cm = 75 cm."] },
    ],
    exemple: [
      { enunt: "Câți centimetri are 3 m?", pasi: ["1 m = 100 cm", "3 × 100 = 300"], raspuns: "300 cm" },
      { enunt: "O panglică are 80 cm. Tai 25 cm. Cât rămâne?", pasi: ["80 − 25 = 55"], raspuns: "55 cm" },
    ],
    deRetinut: ["1 m = 10 dm = 100 cm; 1 dm = 10 cm.", "Măsurăm de la 0."],
    greseli: [{ greseala: "Măsoară de la marginea riglei sau de la 1.", sfat: "Colorați cu marker gradația 0 pe riglă." }],
    jocAcasa: [{ titlu: "Mai lung sau mai scurt?", materiale: "riglă, metru de croitorie", cum: "Estimați lungimea a 5 obiecte, apoi măsurați. Cine a estimat mai aproape?" }],
    profesori: {
      cumPredam: ["Întâi măsurări cu unități nestandard (palme, creioane), discuție despre de ce rezultatele diferă, apoi rigla.", "Construim un metru din 10 benzi de câte 10 cm: legătura m–dm–cm devine vizibilă.", "Estimare înainte de fiecare măsurare."],
      intrebari: ["De ce pornim de la 0?", "Ce unitate alegi pentru lungimea clasei?"],
      verificare: ["Măsoară 3 obiecte și scrie rezultatele cu unitatea."],
      diferentiere: ["**Sprijin:** doar cm, obiecte scurte.", "**Extindere:** transformări 2 m 30 cm = 230 cm."],
      materiale: ["rigle", "metru de croitorie", "ruletă", "benzi de 10 cm"],
    },
  },
  {
    lectie: "c2-l40",
    rezumat: "Cântărim cu kilogramul (kg) și măsurăm lichidele cu litrul (l).",
    obiective: ["să citești un cântar simplu", "să compari obiecte după masă", "să măsori capacitatea în litri"],
    descopera: {
      text: ["Un pachet de zahăr are 1 kilogram. O sticlă mare de apă are 2 litri. Ce e mai greu: un pachet de zahăr sau o pană? Ținem câte unul în fiecare mână: simțim diferența!"],
      vizual: { m: { tip: "cantar", valoare: 3, max: 10, pas: 1, unitate: "kg", obiect: "🍉" }, legenda: "pepenele are 3 kg" },
    },
    sectiuni: [
      { titlu: "1. Masa: kilogramul", text: ["Kilogramul (kg) măsoară cât de greu e un obiect. Pe balanță, partea mai grea coboară."], regula: "Masa se măsoară cu cântarul; unitatea: kilogramul." },
      { titlu: "2. Capacitatea: litrul", text: ["Litrul (l) măsoară cât lichid încape într-un vas. Într-o găleată încap mai mulți litri decât într-o cană."], vizual: { m: { tip: "recipient", valoare: 4, max: 10, pas: 1, unitate: "l" } } },
      { titlu: "3. Calcule", text: ["5 kg + 3 kg = 8 kg; 10 l − 4 l = 6 l. Adunăm doar mărimi de același fel."] },
    ],
    exemple: [{ enunt: "Mama cumpără 2 kg de mere și 3 kg de cartofi. Câte kilograme duce?", pasi: ["2 + 3 = 5"], raspuns: "5 kg" }],
    deRetinut: ["masă → kg (cântar); capacitate → l (vas gradat)."],
    greseli: [{ greseala: "Crede că un obiect mai mare e mereu mai greu.", sfat: "Comparați o pernă și o carte pe balanță." }],
    jocAcasa: [{ titlu: "Bucătarul", materiale: "cântar de bucătărie, o cană gradată", cum: "Cântăriți fructe, măsurați apa pentru supă. Copilul citește valorile." }],
    profesori: {
      cumPredam: ["Concret: balanță cu talere, sticle de 1 l și 2 l, pachete de 1 kg. Estimăm, apoi verificăm.", "Atenție la limbaj: „masă” în matematică, „greutate” în vorbirea de zi cu zi."],
      intrebari: ["Ce e mai greu? Cum verifici?", "Câte pahare umplu un litru?"],
      verificare: ["Citește corect un cântar și un vas gradat."],
      diferentiere: ["**Sprijin:** comparări directe (mai greu / mai ușor).", "**Extindere:** gramul (1 kg = 1000 g)."],
      materiale: ["balanță cu talere", "pachete de 1 kg", "sticle de 1 l și 2 l", "cană gradată"],
    },
  },
  {
    lectie: "c2-l41",
    rezumat: "Măsurăm timpul: citim ceasul (ore fixe, jumătăți și sferturi de oră), cunoaștem zilele săptămânii, lunile și anotimpurile.",
    obiective: ["să citești ora pe ceasul cu limbi", "să calculezi cât a durat o activitate", "să cunoști zilele săptămânii, lunile și anotimpurile"],
    descopera: {
      text: ["Ora de matematică începe la 8:00 și se termină la 8:50. Cât a durat? Pe ceas, limba mare a făcut aproape un tur întreg."],
      vizual: { m: { tip: "ceas", ore: 8, minute: 30 }, legenda: "8 și jumătate (8:30)" },
    },
    sectiuni: [
      { titlu: "1. Ceasul", text: ["**Limba mică** arată ora. **Limba mare** arată minutele: când e la 12 avem o oră fixă, când e la 6 avem „și jumătate”, la 3 „și un sfert”, la 9 „fără un sfert”."], regula: "1 oră = 60 de minute; o jumătate de oră = 30 de minute; un sfert de oră = 15 minute." },
      { titlu: "2. Durata", text: ["De la 9:00 la 11:00 au trecut 2 ore. De la 10:00 la 10:30 a trecut o jumătate de oră."] },
      { titlu: "3. Calendarul", text: ["O săptămână are 7 zile, de luni până duminică. Un an are 12 luni și 4 anotimpuri: primăvara, vara, toamna, iarna."], vizual: { m: { tip: "calendar", elemente: ["luni", "marți", "miercuri", "joi", "vineri", "sâmbătă", "duminică"], evidentiat: 2 } } },
    ],
    exemple: [
      { enunt: "Filmul începe la 5:00 și durează 2 ore. La ce oră se termină?", pasi: ["5 + 2 = 7"], raspuns: "la 7:00" },
      { enunt: "Azi e joi. Ce zi va fi peste 3 zile?", pasi: ["vineri, sâmbătă, duminică"], raspuns: "duminică" },
    ],
    deRetinut: ["1 oră = 60 min; 1 zi = 24 de ore; 1 săptămână = 7 zile; 1 an = 12 luni."],
    greseli: [{ greseala: "Confundă limba mică cu limba mare.", sfat: "Limba mică e „ora” (cuvânt scurt), limba mare e „minutele” (cuvânt lung)." }],
    jocAcasa: [{ titlu: "Programul zilei", materiale: "un ceas, o foaie", cum: "Notați ora la care faceți 5 activități (micul dejun, școala, joaca). Calculați cât durează joaca." }],
    profesori: {
      cumPredam: ["Folosiți un ceas din carton cu limbi mobile; fiecare copil are unul.", "Legătura cu fracțiile: jumătate de oră, sfert de oră (sferturile cadranului).", "Calendarul clasei, completat zilnic."],
      intrebari: ["Unde e limba mare la „și jumătate”?", "Cât durează pauza?"],
      verificare: ["Citește 4 ore pe ceas și potrivește ora pe ceasul de carton."],
      diferentiere: ["**Sprijin:** doar ore fixe.", "**Extindere:** ceasul digital, minute din 5 în 5."],
      materiale: ["ceasuri de carton", "calendar", "clepsidră"],
    },
  },
  {
    lectie: "c2-l42",
    rezumat: "Cunoaștem banii României: leul și banul. Plătim, calculăm costuri și restul.",
    obiective: ["să recunoști monedele și bancnotele", "să știi că 1 leu = 100 de bani", "să calculezi suma, costul total și restul"],
    descopera: {
      text: ["La chioșc, o înghețată costă 7 lei. Plătești cu o bancnotă de 10 lei. Câți lei primești rest? 10 − 7 = 3 lei."],
      vizual: { m: { tip: "bani", piese: [1000, 500, 100, 100] }, legenda: "10 lei + 5 lei + 1 leu + 1 leu = 17 lei" },
    },
    sectiuni: [
      { titlu: "1. Monede și bancnote", text: ["Monede: 1, 5, 10, 50 de bani. Bancnote: 1, 5, 10, 50, 100 de lei."], regula: "1 leu = 100 de bani." },
      { titlu: "2. Numărăm banii", text: ["Începem cu bancnotele cele mai mari, apoi le adăugăm pe cele mici: 50 + 10 + 5 = 65 de lei."] },
      { titlu: "3. Restul", text: ["Restul = suma dată − prețul. Verificăm: prețul + restul = suma dată."] },
    ],
    exemple: [
      { enunt: "Un caiet costă 4 lei. Cât costă 5 caiete?", pasi: ["5 × 4 = 20"], raspuns: "20 de lei" },
      { enunt: "Plătești 50 de lei pentru o carte de 37 de lei. Cât rest primești?", pasi: ["50 − 37 = 13", "Proba: 37 + 13 = 50"], raspuns: "13 lei" },
    ],
    deRetinut: ["1 leu = 100 de bani.", "rest = bani dați − preț."],
    greseli: [{ greseala: "Numără monedele, nu valoarea lor.", sfat: "Spuneți valoarea fiecărei piese cu voce tare când o adăugați." }],
    jocAcasa: [{ titlu: "Magazinul de acasă", materiale: "bani de jucărie sau reali, etichete cu prețuri", cum: "Copilul e vânzător: încasează și dă rest. Apoi schimbați rolurile." }],
    profesori: {
      cumPredam: ["Jocul de rol „La magazin” este cea mai bună lecție: prețuri reale, bani de jucărie.", "Legătura cu adunarea/scăderea și cu înmulțirea (costul mai multor obiecte la fel)."],
      intrebari: ["Cu ce bancnote plătești exact 26 de lei?", "Cum verifici restul?"],
      verificare: ["Plătește corect 3 sume și calculează restul la 2 cumpărături."],
      diferentiere: ["**Sprijin:** doar lei, sume până la 20.", "**Extindere:** bani și lei (2 lei și 50 de bani)."],
      materiale: ["bani de jucărie", "etichete cu prețuri", "pliant de magazin"],
    },
  },
];
