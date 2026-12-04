import type { LectieTeorie } from "@/domeniu/teorie";
import { MAT_NUMERE } from "./cap0";

const MAT_100 = ["mănunchiuri de câte 10 bețișoare", "numărătoarea cu bile (tijele Z și U)", "tabelul 1–100 (careul numerelor)", "bancnote de jucărie de 10 lei și monede de 1 leu", ...MAT_NUMERE.slice(3)];

/** Cap. 2 · Numerele naturale 0–100 */
export const CAP2: LectieTeorie[] = [
  {
    lectie: "c1-l15",
    rezumat: "Numărăm din 10 în 10: 10, 20, 30, …, 100. **Zece zeci** formează **o sută**.",
    obiective: ["să numeri din 10 în 10 până la 100", "să citești și să scrii zecile întregi", "să știi că 10 zeci = 100"],
    descopera: {
      text: ["Avem cutii cu câte 10 creioane. O cutie: 10. Două cutii: 20. Trei cutii: 30… Zece cutii: 100 de creioane."],
      vizual: { m: { tip: "numaratoare", tinta: 40, text: "" }, legenda: "40 = 4 zeci" },
    },
    sectiuni: [
      {
        titlu: "1. Zecile întregi",
        text: ["Zece, douăzeci, treizeci, patruzeci, cincizeci, șaizeci, șaptezeci, optzeci, nouăzeci, o sută. Toate se termină în 0: nu au unități libere."],
        regula: "10 zeci = 100 (o sută)",
      },
      {
        titlu: "2. Cifra zecilor ne spune câte cutii sunt",
        text: ["În 70, cifra 7 arată 7 zeci. 100 are trei cifre: 1 sută, 0 zeci, 0 unități."],
      },
    ],
    exemple: [
      { enunt: "Câte zeci are 60?", pasi: ["60 se citește șaizeci: 6 zeci."], raspuns: "6 zeci" },
      { enunt: "Continuă: 30, 40, 50, …", pasi: ["Creștem din 10 în 10."], raspuns: "60, 70, 80" },
    ],
    deRetinut: ["Zecile întregi se termină în 0.", "10 zeci = 100."],
    greseli: [{ greseala: "Scrie „șaizeci” ca 610 sau 6.", sfat: "Folosiți tabelul Z | U: 6 la zeci, 0 la unități." }],
    jocAcasa: [{ titlu: "Pași de uriaș", materiale: "o scară sau dale pe trotuar", cum: "La fiecare pas copilul spune următoarea zece: 10, 20, 30… până la 100, apoi înapoi." }],
    profesori: {
      cumPredam: [
        "**Concret:** mănunchiuri de câte 10 bețișoare; numărarea mănunchiurilor.",
        "**Desen:** bare de câte 10 pătrățele; coloana a zecea din careul 1–100.",
        "**Simbol:** scrierea zecilor întregi și numărarea înainte și înapoi din 10 în 10.",
      ],
      intrebari: ["De ce zecile întregi se termină în 0?", "Câte zeci are 100?", "Ce zece vine după 90?"],
      verificare: ["Copilul numără din 10 în 10 înainte și înapoi, fără greșeală."],
      diferentiere: ["**Sprijin:** bancnote de 10 lei numărate.", "**Extindere:** numărare din 10 în 10 pornind de la 3 (3, 13, 23…)."],
      materiale: MAT_100,
    },
  },
  {
    lectie: "c1-l16",
    rezumat: "Orice număr până la 100 se formează din **zeci** și **unități**: 47 = 4 zeci și 7 unități.",
    obiective: ["să formezi un număr din zeci și unități", "să descompui un număr: 47 = 40 + 7", "să spui valoarea fiecărei cifre"],
    descopera: {
      text: ["Avem 4 cutii de câte 10 nasturi și încă 7 nasturi. Avem 40 și 7, adică 47 de nasturi."],
      vizual: { m: { tip: "numaratoare", tinta: 47, text: "" }, legenda: "47 = 4 zeci și 7 unități" },
    },
    sectiuni: [
      {
        titlu: "1. Tabelul Z | U",
        text: ["Scriem câte zeci sunt la Z și câte unități sunt la U. Cifra zecilor stă în stânga, cifra unităților în dreapta."],
        pasi: ["Numără zecile.", "Numără unitățile.", "Scrie Z apoi U."],
      },
      {
        titlu: "2. Descompunerea",
        text: ["47 = 40 + 7. Cifra 4 valorează 40, cifra 7 valorează 7. Când nu avem unități, scriem 0: 5 zeci = 50."],
        regula: "Fiecare cifră are o valoare după locul ei.",
      },
    ],
    exemple: [
      { enunt: "Ce număr are 8 zeci și 3 unități?", pasi: ["80 + 3 = 83"], raspuns: "83" },
      { enunt: "Descompune 59.", pasi: ["5 zeci și 9 unități"], raspuns: "59 = 50 + 9" },
    ],
    deRetinut: ["Z în stânga, U în dreapta.", "47 = 40 + 7.", "Dacă nu sunt unități, scriem 0."],
    greseli: [{ greseala: "Scrie 4 zeci și 7 unități ca 407.", sfat: "Numerele până la 99 au doar două cifre: o căsuță Z și o căsuță U." }],
    jocAcasa: [{ titlu: "Banii în pușculiță", materiale: "bancnote de 10 lei și monede de 1 leu (de jucărie)", cum: "Copilul numără o sumă: întâi bancnotele de 10, apoi monedele, și scrie suma." }],
    profesori: {
      cumPredam: [
        "**Concret:** bețișoare (mănunchiuri și libere), bani de jucărie.",
        "**Desen:** bare și puncte; numărătoarea cu bile pe tijele Z și U.",
        "**Simbol:** tabelul Z | U și descompunerea 47 = 40 + 7.",
      ],
      intrebari: ["Ce valoare are cifra 6 în 63? Dar în 36?", "Ce număr ai dacă mai adaugi o zece la 47?"],
      verificare: ["Copilul formează cu material un număr dictat și îl descompune în scris."],
      diferentiere: ["**Sprijin:** tabelul Z | U pe fișă.", "**Extindere:** „Ce număr are 3 zeci și 14 unități?” (44)."],
      materiale: MAT_100,
    },
  },
  {
    lectie: "c1-l17",
    rezumat: "Citim și scriem numerele până la 100 cu **cifre** și cu **litere**.",
    obiective: ["să citești corect numerele până la 100", "să scrii cu litere numerele", "să recunoști numărul scris cu litere"],
    descopera: { text: ["Pe un bilet scrie „treizeci și patru”. Treizeci înseamnă 3 zeci, patru înseamnă 4 unități. Numărul este 34."] },
    sectiuni: [
      {
        titlu: "1. Numerele de la 11 la 19",
        text: ["Au o formă specială: unsprezece, doisprezece, treisprezece, paisprezece, cincisprezece, șaisprezece, șaptesprezece, optsprezece, nouăsprezece. „Spre zece” înseamnă „peste zece”."],
      },
      {
        titlu: "2. Zeci „și” unități",
        text: ["De la 21 încolo spunem zecile, apoi „și”, apoi unitățile: douăzeci și unu, patruzeci și cinci, nouăzeci și nouă."],
        regula: "Zecile + „și” + unitățile.",
      },
    ],
    exemple: [
      { enunt: "Scrie cu litere: 76.", pasi: ["7 zeci → șaptezeci", "6 unități → șase"], raspuns: "șaptezeci și șase" },
      { enunt: "Scrie cu cifre: cincizeci și opt.", pasi: ["5 zeci, 8 unități"], raspuns: "58" },
    ],
    deRetinut: ["11–19 au forma „…sprezece”.", "Restul: zecile + și + unitățile."],
    greseli: [{ greseala: "Scrie „doisprezece” ca 21.", sfat: "„Doi-spre-zece” = doi peste zece: 10 + 2 = 12." }],
    jocAcasa: [{ titlu: "Dictare cu bilețele", materiale: "bilețele, creion", cum: "Părintele scrie un număr cu litere, copilul îl scrie cu cifre; apoi invers." }],
    profesori: {
      cumPredam: [
        "**Concret:** numărul format cu material, apoi rostit.",
        "**Desen:** cartonașe cu cifre și cu cuvinte, de potrivit.",
        "**Simbol:** scrierea cu litere, cu atenție la ortografie (cincisprezece, șaisprezece).",
      ],
      intrebari: ["Ce înseamnă „spre” în unsprezece?", "Cum citești 40?"],
      verificare: ["Dictare: 5 numere cu cifre, 3 cu litere."],
      diferentiere: ["**Sprijin:** lista cu zecile scrise cu litere.", "**Extindere:** găsiți greșelile într-o listă de numere scrise cu litere."],
      materiale: MAT_100,
    },
  },
  {
    lectie: "c1-l18",
    rezumat: "Pe degete arătăm toate numerele până la 99: **unitățile pe mâna dreaptă, zecile pe mâna stângă**.",
    obiective: ["să arăți numere până la 99 pe degete", "să citești un număr arătat pe mâini", "să folosești degetele la calcul mintal"],
    descopera: {
      text: ["Mâna dreaptă: degetul mare = 5, celelalte = câte 1. Mâna stângă face la fel, dar cu zeci: degetul mare = 50, celelalte = câte 10. Pentru 37: stânga arată 30 (trei degete), dreapta arată 7 (degetul mare și două degete)."],
      vizual: { m: { tip: "degete", valoare: 37 }, legenda: "37: stânga 30, dreapta 7" },
    },
    sectiuni: [
      {
        titlu: "1. Mâna dreaptă: unitățile",
        text: ["1, 2, 3, 4 = degete mici; 5 = degetul mare; 6 = degetul mare și un deget mic; 9 = degetul mare și patru degete mici."],
      },
      {
        titlu: "2. Mâna stângă: zecile",
        text: ["10, 20, 30, 40 = degete mici; 50 = degetul mare; 60 = degetul mare și un deget mic; 90 = degetul mare și patru degete mici."],
        regula: "Stânga = zecile (mare = 50); dreapta = unitățile (mare = 5).",
      },
    ],
    exemple: [
      { enunt: "Cum arăți 62?", pasi: ["60 = degetul mare stâng și un deget mic", "2 = două degete mici la dreapta"], raspuns: "stânga: mare + 1; dreapta: 2" },
      { enunt: "Stânga: două degete mici. Dreapta: degetul mare și un deget mic. Ce număr este?", pasi: ["20 și 6"], raspuns: "26" },
    ],
    deRetinut: ["Dreapta = unități, stânga = zeci.", "Degetul mare valorează 5 (dreapta) sau 50 (stânga)."],
    greseli: [{ greseala: "Pune zecile pe mâna dreaptă.", sfat: "Puneți mâinile pe bancă, cu palmele în jos: ordinea mâinilor e ca ordinea cifrelor (Z în stânga, U în dreapta)." }],
    jocAcasa: [{ titlu: "Fulgerul", materiale: "doar mâinile", cum: "Părintele spune un număr; copilul îl arată pe degete cât mai repede. Apoi schimbați rolurile." }],
    profesori: {
      cumPredam: [
        "**Concret:** mâinile pe bancă, cu palmele în jos; atingem degetele când „le activăm”.",
        "**Desen:** mâini desenate (aplicația: atelierul Finger Math).",
        "**Simbol:** legătura cu tabelul Z | U.",
        "Finger Math (fără soroban) sprijină calculul mintal 0–100; folosiți-l ca etapă, nu ca înlocuitor al strategiilor.",
      ],
      intrebari: ["De ce degetul mare valorează 5?", "Ce număr arăți cu ambele degete mari?"],
      verificare: ["Copilul arată 8 numere dictate fără ezitare."],
      diferentiere: ["**Sprijin:** doar mâna dreaptă (0–9).", "**Extindere:** +10 și −10 pe mâna stângă."],
      materiale: ["mâinile", "atelierul Finger Math din aplicație", "cartonașe cu numere"],
    },
  },
  {
    lectie: "c1-l19",
    rezumat: "Găsim vecinii numerelor până la 100 și numărăm din 2 în 2, din 5 în 5 și din 10 în 10.",
    obiective: ["să găsești predecesorul și succesorul", "să numeri cu pas de 2, 5, 10", "să recunoști numerele pare și impare până la 100"],
    descopera: {
      text: ["În careul 1–100, numerele stau câte 10 pe rând. Vecinii lui 45 sunt alături: 44 și 46. Sub 45 este 55 (cu 10 mai mult)."],
      vizual: { m: { tip: "sir", elemente: [40, 45, 50, null, 60] }, legenda: "Din 5 în 5: 40, 45, 50, 55, 60" },
    },
    sectiuni: [
      {
        titlu: "1. Vecinii",
        text: ["Predecesorul: cu 1 mai mic. Succesorul: cu 1 mai mare. Atenție la trecerea peste zece: vecinii lui 60 sunt 59 și 61."],
      },
      {
        titlu: "2. Numărare cu pas",
        text: ["Din 2 în 2: 2, 4, 6, 8… Din 5 în 5: 5, 10, 15, 20… (se termină în 5 sau 0). Din 10 în 10: 10, 20, 30…"],
        regula: "Din 5 în 5, ultima cifră e mereu 5 sau 0.",
      },
    ],
    exemple: [
      { enunt: "Care sunt vecinii lui 70?", pasi: ["70 − 1 = 69", "70 + 1 = 71"], raspuns: "69 și 71" },
      { enunt: "Continuă: 35, 40, 45, …", pasi: ["Crește cu 5."], raspuns: "50, 55" },
    ],
    deRetinut: ["Vecinii: ±1.", "Din 10 în 10: cifra zecilor crește cu 1.", "Pare: 0, 2, 4, 6, 8 la final."],
    greseli: [{ greseala: "Spune că după 69 vine 610.", sfat: "Pe careu, după 69 coborâm pe rândul următor: 70." }],
    jocAcasa: [{ titlu: "Săriturile broscuței", materiale: "careul 1–100 tipărit, un nasture", cum: "Broscuța sare din 2 în 2 (sau 5, 10); copilul spune unde aterizează." }],
    profesori: {
      cumPredam: [
        "**Concret:** careul 1–100 pe perete; copiii acoperă numerele din 5 în 5.",
        "**Desen:** salturi pe axă.",
        "**Simbol:** șiruri cu regulă, vecini scriși cu < (69 < 70 < 71).",
      ],
      intrebari: ["Ce observi la coloanele din careu?", "Ce vecini are 100?"],
      verificare: ["Copilul completează șiruri cu pas 2, 5, 10 și vecinii a 5 numere."],
      diferentiere: ["**Sprijin:** careul la vedere.", "**Extindere:** șiruri descrescătoare și cu pas 3."],
      materiale: MAT_100,
    },
  },
  {
    lectie: "c1-l20",
    rezumat: "Comparăm și ordonăm numerele până la 100: întâi **zecile**, apoi **unitățile**.",
    obiective: ["să compari numere până la 100", "să ordonezi crescător și descrescător", "să găsești cel mai mic și cel mai mare număr"],
    descopera: {
      text: ["Care cutie are mai multe bomboane: 58 sau 85? 85 are 8 zeci, 58 doar 5 zeci. Deci 58 < 85."],
      vizual: { m: { tip: "balanta", stanga: "58", dreapta: "85", valStanga: 58, valDreapta: 85 }, legenda: "58 < 85" },
    },
    sectiuni: [
      {
        titlu: "1. Comparăm pe ordine",
        text: ["Întâi zecile. Dacă zecile sunt egale, comparăm unitățile: 63 > 61."],
        pasi: ["Compară zecile.", "Dacă sunt egale, compară unitățile.", "Pune semnul: vârful spre numărul mai mic."],
        regula: "Zecile decid primele.",
      },
      {
        titlu: "2. Ordonăm",
        text: ["Crescător: de la cel mai mic la cel mai mare. Descrescător: invers. Găsim întâi cel mai mic (sau cel mai mare) număr."],
      },
    ],
    exemple: [
      { enunt: "Compară 47 și 74.", pasi: ["4 zeci < 7 zeci"], raspuns: "47 < 74" },
      { enunt: "Ordonează descrescător: 39, 93, 60, 9.", pasi: ["Cel mai mare: 93", "Apoi 60, 39, 9"], raspuns: "93, 60, 39, 9" },
    ],
    deRetinut: ["Comparăm întâi zecile.", "Numerele cu aceleași cifre în altă ordine sunt diferite (47 ≠ 74)."],
    greseli: [{ greseala: "Ordonează după prima cifră scrisă și pune 9 după 80.", sfat: "Numărul de o cifră are 0 zeci: e mai mic decât orice număr de două cifre." }],
    jocAcasa: [{ titlu: "Prețurile din reclamă", materiale: "un pliant de magazin", cum: "Copilul alege trei produse și le ordonează după preț." }],
    profesori: {
      cumPredam: [
        "**Concret:** sume de bani de jucărie comparate (bancnotele de 10 întâi).",
        "**Desen:** axa 0–100 cu numerele plasate aproximativ.",
        "**Simbol:** <, >, = și șiruri ordonate.",
      ],
      intrebari: ["De ce 9 < 80 deși 9 > 8?", "Ce numere sunt între 46 și 52?"],
      verificare: ["Copilul compară 8 perechi și ordonează 5 numere."],
      diferentiere: ["**Sprijin:** tabelul Z | U pentru fiecare număr.", "**Extindere:** „Cel mai mare număr de două cifre cu cifre diferite”."],
      materiale: MAT_100,
    },
  },
];
