import type { LectieTeorie } from "@/domeniu/teorie";

/** Cap. 2 · Adunarea și scăderea în concentrul 0–1000 */
export const CAP2: LectieTeorie[] = [
  {
    lectie: "c2-l15",
    rezumat: "Adunăm și scădem numere până la 1000 fără trecere peste ordin: sute cu sute, zeci cu zeci, unități cu unități.",
    obiective: [
      "să cunoști termenii: **termen, sumă, descăzut, scăzător, diferență**",
      "să aduni și să scazi sute întregi și zeci întregi (300 + 400, 750 − 30)",
      "să aduni și să scazi în coloană, fără trecere peste ordin",
    ],
    descopera: {
      text: ["Biblioteca școlii are 342 de cărți. Primește încă 125. Punem cărțile pe rafturi: 3 rafturi de 100 + 1 raft de 100 = 4 rafturi; 4 teancuri de 10 + 2 teancuri de 10 = 6 teancuri; 2 cărți + 5 cărți = 7 cărți. Total: 467 de cărți."],
      vizual: { m: { tip: "coloana", a: 342, b: 125, operatie: "+" } },
    },
    sectiuni: [
      {
        titlu: "1. Numele numerelor",
        text: ["La adunare: **termen + termen = sumă** (342 + 125 = 467).", "La scădere: **descăzut − scăzător = diferență** (467 − 125 = 342)."],
      },
      {
        titlu: "2. Sute și zeci întregi",
        text: ["300 + 400 = 700, pentru că 3 sute + 4 sute = 7 sute. 750 − 30 = 720, pentru că 5 zeci − 3 zeci = 2 zeci."],
        regula: "Calculăm cu „sute” și „zeci” ca și cum ar fi obiecte.",
      },
      {
        titlu: "3. În coloană",
        text: ["Scriem numerele unul sub altul: unitățile sub unități, zecile sub zeci, sutele sub sute. Calculăm de la dreapta la stânga."],
        pasi: ["Unitățile: 2 + 5 = 7", "Zecile: 4 + 2 = 6", "Sutele: 3 + 1 = 4"],
      },
    ],
    exemple: [
      { enunt: "512 + 364 = ?", pasi: ["U: 2 + 4 = 6", "Z: 1 + 6 = 7", "S: 5 + 3 = 8", "Proba: 876 − 364 = 512"], raspuns: "876" },
      { enunt: "689 − 254 = ?", pasi: ["U: 9 − 4 = 5", "Z: 8 − 5 = 3", "S: 6 − 2 = 4", "Proba: 435 + 254 = 689"], raspuns: "435" },
      { enunt: "Un magazin avea 465 de caiete. A vândut 230. Câte au rămas?", pasi: ["Caut o parte: scad.", "465 − 230 = 235"], raspuns: "Au rămas 235 de caiete." },
    ],
    deRetinut: ["termen + termen = sumă; descăzut − scăzător = diferență", "În coloană: U sub U, Z sub Z, S sub S; începem din dreapta.", "Proba adunării: scădere. Proba scăderii: adunare."],
    greseli: [
      { greseala: "Începe calculul din stânga.", sfat: "Puneți o săgeată ← deasupra coloanei: „pornim de la unități”." },
      { greseala: "Așază 342 + 25 cu 25 sub 34.", sfat: "Aliniem la dreapta: unitățile sub unități." },
    ],
    jocAcasa: [{ titlu: "Casa de marcat", materiale: "bancnote de jucărie (100, 10, 1 leu)", cum: "Cumpărați „produse” cu prețuri până la 500 de lei. Copilul adună prețurile cu bancnotele, apoi pe hârtie." }],
    profesori: {
      cumPredam: [
        "**Concret:** blocuri baza 10 (plăci, bare, cuburi) sau bani (100, 10, 1). Adunăm plăcile cu plăcile etc.",
        "**Desen:** schema S | Z | U cu pătrate, linii și puncte.",
        "**Simbol:** întâi descompunând (342 + 125 = 300 + 100 + 40 + 20 + 2 + 5), apoi în coloană.",
        "Introducem vocabularul (termen, sumă, descăzut, scăzător, diferență) și îl folosim constant.",
      ],
      intrebari: ["Ce aduni întâi în coloană? De ce?", "Cum se numesc numerele dintr-o scădere?", "Cum verifici?"],
      verificare: ["5 exerciții în coloană cu proba; denumirea termenilor într-un exercițiu dat."],
      diferentiere: ["**Sprijin:** tabel S | Z | U desenat pe caiet, blocuri la vedere.", "**Extindere:** calcul mental cu sute și zeci întregi (430 + 250)."],
      materiale: ["blocuri baza 10", "bani de jucărie", "caiet cu pătrățele"],
    },
  },
  {
    lectie: "c2-l16",
    rezumat: "Adunăm și scădem cu trecere peste ordin: 10 unități se schimbă într-o zece (ținem minte), iar la scădere „împrumutăm” o zece.",
    obiective: ["să aduni cu trecere peste ordin (ținem minte 1)", "să scazi cu trecere peste ordin (împrumutăm 1)", "să faci proba"],
    descopera: {
      text: ["Avem 368 de bile și mai primim 457. Unitățile: 8 + 7 = 15 bile. 15 bile libere înseamnă o zece și 5 unități! Schimbăm 10 bile într-o zece și o mutăm la zeci. Asta înseamnă „ținem minte 1”."],
      vizual: { m: { tip: "coloana", a: 368, b: 457, operatie: "+" }, indiciu: 2 },
    },
    sectiuni: [
      {
        titlu: "1. Adunarea: ținem minte",
        text: ["368 + 457: unitățile 8 + 7 = 15 → scriem 5, ținem minte 1 zece. Zecile: 6 + 5 + 1 = 12 → scriem 2, ținem minte 1 sută. Sutele: 3 + 4 + 1 = 8. Rezultat: 825."],
        regula: "Când la un ordin obții 10 sau mai mult, scrii cifra unităților și ții minte 1 pentru ordinul următor.",
      },
      {
        titlu: "2. Scăderea: împrumutăm",
        text: ["542 − 278: la unități 2 − 8 nu se poate. Împrumutăm o zece: din 4 zeci rămân 3, iar la unități avem 12. 12 − 8 = 4. La zeci 3 − 7 nu se poate: împrumutăm o sută, avem 13 zeci. 13 − 7 = 6. Sutele: 4 − 2 = 2. Rezultat: 264."],
        pasi: ["Se poate scădea? Dacă nu, împrumut 1 de la ordinul din stânga.", "Tai cifra din stânga și scriu deasupra cu 1 mai puțin.", "Adaug 10 la cifra la care lucrez.", "Scad și trec mai departe."],
      },
      {
        titlu: "3. Când împrumutăm de la 0",
        text: ["503 − 247: la unități 3 − 7 nu se poate, dar la zeci este 0! Împrumutăm o sută: 5 sute devin 4 sute și 10 zeci. Apoi din 10 zeci luăm una: rămân 9 zeci, iar unitățile devin 13. 13 − 7 = 6; 9 − 4 = 5; 4 − 2 = 2. Rezultat: 256."],
        regula: "Proba: 256 + 247 = 503.",
      },
    ],
    exemple: [
      { enunt: "476 + 389 = ?", pasi: ["U: 6 + 9 = 15 → 5, țin minte 1", "Z: 7 + 8 + 1 = 16 → 6, țin minte 1", "S: 4 + 3 + 1 = 8"], raspuns: "865" },
      { enunt: "631 − 487 = ?", pasi: ["U: 11 − 7 = 4 (am împrumutat)", "Z: 12 − 8 = 4 (am împrumutat)", "S: 5 − 4 = 1", "Proba: 144 + 487 = 631"], raspuns: "144" },
      { enunt: "La o serbare au venit 258 de părinți și 167 de bunici. Câți invitați au venit?", pasi: ["258 + 167 = 425"], raspuns: "Au venit 425 de invitați." },
    ],
    deRetinut: ["10 unități = 1 zece, 10 zeci = 1 sută: de aceea „ținem minte”.", "La scădere, dacă cifra de sus e mai mică, împrumutăm de la ordinul următor.", "Facem mereu proba."],
    greseli: [
      { greseala: "Uită să adauge 1-ul ținut minte.", sfat: "Scrieți 1-ul mic deasupra coloanei următoare, în culoare." },
      { greseala: "La scădere scade cifra mică din cea mare (8 − 2 în loc de 12 − 8).", sfat: "Întrebați mereu: „cifra de sus este mai mare?”" },
      { greseala: "Uită să micșoreze cifra de la care a împrumutat.", sfat: "Tăiați cifra și scrieți deasupra noua valoare." },
    ],
    jocAcasa: [{ titlu: "Schimbul la bancă", materiale: "bancnote de jucărie de 100, 10, 1", cum: "Părintele e banca. Copilul plătește 274 de lei având doar o bancnotă de 500: trebuie să „spargă” bancnote ca să dea rest." }],
    profesori: {
      cumPredam: [
        "Trecerea peste ordin se înțelege doar prin **schimb concret**: 10 cuburi se schimbă pe o bară, o bară se „sparge” în 10 cuburi.",
        "Arătați fiecare pas cu blocuri și, în paralel, scrieți-l în coloană (aceeași culoare pentru 1-ul ținut minte și bara schimbată).",
        "Abia după ce copilul explică schimbul cu blocuri trecem la algoritmul scris.",
        "Ordinea: trecere la unități → trecere la zeci → trecere la ambele → scădere cu 0 la zeci (503 − 247).",
      ],
      intrebari: ["De unde vine 1-ul scris deasupra?", "Ce s-a întâmplat cu cele 10 unități?", "De ce 4 a devenit 3?"],
      verificare: ["Copilul explică un exercițiu cu blocuri și îl scrie în coloană.", "6 exerciții cu probă, inclusiv unul cu 0 la zeci."],
      diferentiere: ["**Sprijin:** trecere doar la unități, cu blocuri.", "**Extindere:** găsește cifrele lipsă: 4□7 + 2□5 = 7□2."],
      materiale: ["blocuri baza 10", "bani de jucărie", "creioane colorate pentru „ținem minte”"],
    },
  },
  {
    lectie: "c2-l17",
    rezumat: "Adunarea și scăderea sunt operații inverse: una o „desface” pe cealaltă. Folosim asta la probă și ca să aflăm un număr necunoscut.",
    obiective: ["să faci proba adunării și a scăderii", "să scrii operația inversă", "să afli un termen necunoscut"],
    descopera: {
      text: ["Pe o balanță, în stânga sunt 245 de grame și o cutie misterioasă, în dreapta 600 de grame. Balanța e în echilibru. Cât cântărește cutia? Ce adăugăm la 245 ca să ajungem la 600? 600 − 245 = 355."],
      vizual: { m: { tip: "balanta", stanga: "245 + ?", dreapta: "600", valStanga: 600, valDreapta: 600 } },
    },
    sectiuni: [
      {
        titlu: "1. Operația inversă",
        text: ["Dacă 245 + 355 = 600, atunci 600 − 355 = 245 și 600 − 245 = 355. Scăderea „desface” adunarea."],
        regula: "Proba adunării: suma − un termen = celălalt termen. Proba scăderii: diferența + scăzătorul = descăzutul.",
      },
      {
        titlu: "2. Termenul necunoscut",
        text: ["a + 128 = 400 → a = 400 − 128 = 272.", "a − 150 = 320 → a = 320 + 150 = 470.", "500 − a = 180 → a = 500 − 180 = 320."],
        pasi: ["Desenez bara: întregul și părțile.", "Văd ce lipsește: întregul (adun) sau o parte (scad).", "Calculez și verific înlocuind."],
      },
    ],
    exemple: [
      { enunt: "a + 257 = 612", pasi: ["Caut un termen: scad.", "612 − 257 = 355", "Verific: 355 + 257 = 612"], raspuns: "a = 355" },
      { enunt: "a − 348 = 207", pasi: ["Caut descăzutul (întregul): adun.", "207 + 348 = 555"], raspuns: "a = 555" },
      { enunt: "Scrie operația inversă pentru 438 + 315 = 753.", pasi: ["753 − 315 = 438"], raspuns: "753 − 315 = 438" },
    ],
    deRetinut: ["Termen necunoscut la adunare → scad.", "Descăzut necunoscut → adun.", "Scăzător necunoscut → scad: descăzut − diferență."],
    greseli: [
      { greseala: "La a − 150 = 320 scade: 320 − 150.", sfat: "Desenați bara: a este întregul, deci adunăm." },
      { greseala: "Nu verifică rezultatul.", sfat: "Înlocuiți a în exercițiu: iese adevărat?" },
    ],
    jocAcasa: [{ titlu: "Numărul ascuns", materiale: "o foaie, un pahar", cum: "Părintele ascunde sub pahar un număr din „? + 120 = 350”. Copilul îl ghicește și verifică ridicând paharul." }],
    profesori: {
      cumPredam: [
        "Balanța în echilibru și modelul bară sunt cele două imagini ale egalității. Folosiți-le pe amândouă.",
        "Evitați „trucuri” fără sens („trecem în partea cealaltă cu semn schimbat”). Copilul trebuie să vadă pe bară ce lipsește.",
        "Legați lecția de familiile de operații (lecția următoare).",
      ],
      intrebari: ["Ce lipsește pe bară: întregul sau o parte?", "Cum verifici că a găsit numărul bun?"],
      verificare: ["Rezolvă câte un exercițiu din fiecare tip (termen, descăzut, scăzător) și le explică cu bara."],
      diferentiere: ["**Sprijin:** numere până la 100, cu balanța.", "**Extindere:** „Mă gândesc la un număr…” (probleme de mers invers)."],
      materiale: ["balanța (reală sau desenată)", "benzi de hârtie pentru bare"],
    },
  },
  {
    lectie: "c2-l18",
    rezumat: "Trei numere legate formează o **familie de operații**: două adunări și două scăderi.",
    obiective: ["să scrii cele 4 operații ale unei familii", "să folosești familia ca să afli un număr lipsă"],
    descopera: {
      text: ["Numerele 357, 51 și 408 sunt o familie: 357 + 51 = 408. Din această adunare mai scriem 51 + 357 = 408, 408 − 51 = 357 și 408 − 357 = 51."],
      vizual: { m: { tip: "bara", parti: [{ eticheta: "parte", valoare: 357 }, { eticheta: "parte", valoare: 51 }], total: 408 } },
    },
    sectiuni: [
      {
        titlu: "1. Casa familiei",
        text: ["Cel mai mare număr este „acoperișul” (întregul). Celelalte două sunt părțile. Cu ele scriem 4 operații."],
        pasi: ["parte + parte = întreg", "parte + parte = întreg (în altă ordine)", "întreg − parte = cealaltă parte", "întreg − cealaltă parte = prima parte"],
        regula: "Într-o familie, întregul este mereu cel mai mare număr.",
      },
    ],
    exemple: [
      { enunt: "Scrie familia numerelor 206, 586, 792.", pasi: ["Întregul: 792", "206 + 586 = 792", "586 + 206 = 792", "792 − 586 = 206", "792 − 206 = 586"], raspuns: "patru operații" },
      { enunt: "Familia: 415, 76, 491. 491 − ? = 415", pasi: ["Partea lipsă: 76", "Verific: 491 − 76 = 415"], raspuns: "76" },
    ],
    deRetinut: ["O familie = 3 numere și 4 operații.", "Întregul este cel mai mare."],
    greseli: [{ greseala: "Scrie 357 − 408.", sfat: "Din număr mic nu scădem număr mare: întregul stă primul la scădere." }],
    jocAcasa: [{ titlu: "Triunghiul familiei", materiale: "cartonașe", cum: "Desenați un triunghi: întregul sus, părțile jos. Acoperiți un număr; copilul îl află cu o operație din familie." }],
    profesori: {
      cumPredam: ["Triunghiul familiei și bara sunt aceeași idee: întregul și părțile.", "Familiile cu numere mici (11–18) din manualul de calcul mental 0–20 se extind acum la sute."],
      intrebari: ["Care e întregul? Cum știi?", "Câte operații poți scrie?"],
      verificare: ["Completează 3 familii incomplete."],
      diferentiere: ["**Sprijin:** familii până la 20.", "**Extindere:** familii în care lipsesc două numere, cu un indiciu."],
      materiale: ["cartonașe triunghiulare"],
    },
  },
  {
    lectie: "c2-l19",
    rezumat: "Recapitulăm adunarea și scăderea până la 1000: cu și fără trecere, proba, numărul necunoscut și problemele.",
    obiective: ["să verifici tot ce ai învățat despre adunare și scădere"],
    descopera: { text: ["Calculăm ca niște campioni: așezăm corect, ținem minte, împrumutăm și verificăm."] },
    sectiuni: [{ titlu: "Ce recapitulăm", text: ["Termenii operațiilor.", "Calculul în coloană cu și fără trecere peste ordin.", "Proba și operația inversă.", "Termenul necunoscut.", "Problemele cu una sau două operații."] }],
    exemple: [
      { enunt: "905 − 239 = ?", pasi: ["U: 15 − 9 = 6", "Z: 9 − 3 = 6 (am împrumutat de la sute)", "S: 8 − 2 = 6", "Proba: 666 + 239 = 905"], raspuns: "666" },
    ],
    deRetinut: ["Calculez → verific → scriu răspunsul."],
    greseli: [{ greseala: "Nu face proba.", sfat: "Proba este obligatorie la recapitulare." }],
    jocAcasa: [{ titlu: "Detectivul de calcule", materiale: "hârtie", cum: "Părintele scrie 5 calcule, două greșite. Copilul le găsește cu proba." }],
    profesori: {
      cumPredam: ["Folosiți testul formativ Cap. 2 pe nivelul potrivit fiecărui copil."],
      intrebari: ["Ce greșeli faci cel mai des? Cum le poți evita?"],
      verificare: ["Testul formativ Cap. 2."],
      diferentiere: ["**Sprijin:** blocuri la vedere.", "**Extindere:** exerciții cu cifre lipsă."],
      materiale: ["testul formativ Cap. 2"],
    },
    recapituleaza: ["c2-l15", "c2-l16", "c2-l17", "c2-l18"],
  },
];
