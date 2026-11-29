import type { LectieTeorie } from "@/domeniu/teorie";

const PROF_NUMERE_MATERIALE = ["blocuri baza 10 (cuburi, bare de 10, plăci de 100)", "numărătoarea cu bile (S, Z, U)", "tabelul S | Z | U", "cartonașe cu cifre"];

/** Cap. 1 · Numerele naturale de la 0 la 1000 */
export const CAP1: LectieTeorie[] = [
  {
    lectie: "c2-l06",
    rezumat: "Descoperim **suta**: 10 zeci fac o sută. Formăm numerele până la 1000 din sute, zeci și unități.",
    obiective: ["să știi că 10 unități = 1 zece și 10 zeci = 1 sută", "să formezi un număr din sute, zeci și unități", "să spui valoarea fiecărei cifre"],
    descopera: {
      text: [
        "La librărie, creioanele vin în cutii de 10. Zece cutii de 10 se pun într-o ladă: în ladă sunt 100 de creioane. Lada este **o sută**.",
        "Dacă avem 2 lăzi, 4 cutii și 5 creioane libere, avem 200 + 40 + 5 = 245 de creioane.",
      ],
      vizual: { m: { tip: "numaratoare", tinta: 245, text: "" }, legenda: "245 = 2 sute, 4 zeci, 5 unități" },
    },
    sectiuni: [
      {
        titlu: "1. Unitate, zece, sută, mie",
        text: ["Un cub mic este **o unitate**. 10 cuburi lipite formează o bară: **o zece**. 10 bare formează o placă: **o sută**. 10 plăci formează un cub mare: **o mie** (1000)."],
        regula: "10 unități = 1 zece · 10 zeci = 1 sută · 10 sute = 1 mie",
      },
      {
        titlu: "2. Clasa unităților: S | Z | U",
        text: ["Un număr de trei cifre are trei „case”: sutele, zecile și unitățile. În 245, cifra 2 valorează 200, cifra 4 valorează 40, cifra 5 valorează 5."],
        pasi: ["Numără sutele (plăcile).", "Numără zecile (barele).", "Numără unitățile (cuburile).", "Scrie cifrele în ordinea S, Z, U."],
      },
      {
        titlu: "3. Când lipsește un ordin: cifra 0",
        text: ["Dacă nu avem nicio zece, scriem 0 la zeci: 3 sute și 6 unități = 306. Cifra 0 „ține locul” zecilor."],
        vizual: { m: { tip: "numaratoare", tinta: 306, text: "" }, legenda: "306: tija zecilor e goală" },
        regula: "Zero nu se sare! 306 nu este 36.",
      },
    ],
    exemple: [
      { enunt: "Ce număr are 4 sute, 7 zeci și 2 unități?", pasi: ["400 + 70 + 2"], raspuns: "472" },
      { enunt: "Ce valoare are cifra 8 în 583?", pasi: ["8 stă la zeci.", "8 zeci = 80"], raspuns: "80" },
      { enunt: "Ce număr are 7 sute și 5 unități?", pasi: ["Zeci: niciuna → scriem 0.", "700 + 5 = 705"], raspuns: "705" },
    ],
    deRetinut: ["10 zeci = 1 sută; 10 sute = 1 mie.", "Ordinea cifrelor: sute, zeci, unități.", "Când lipsește un ordin, scriem 0."],
    greseli: [
      { greseala: "Scrie 7 sute și 5 unități ca 75.", sfat: "Folosiți tabelul S | Z | U: fiecare căsuță trebuie completată, chiar și cu 0." },
      { greseala: "Crede că cifra 2 din 245 valorează 2.", sfat: "Întrebați: „2 ce? 2 sute!”" },
    ],
    jocAcasa: [{ titlu: "Banca familiei", materiale: "bancnote de jucărie de 100, 10 și 1 leu", cum: "Părintele cere o sumă (de ex. 352 de lei), copilul o plătește cu cât mai puține bancnote." }],
    profesori: {
      cumPredam: [
        "**Concret:** construim suta din 10 bare de 10 (blocuri baza 10 sau bețișoare grupate în mănunchiuri de câte 100). Copiii trebuie să „simtă” cât de mare e o sută.",
        "**Desen:** placă (pătrat), bară (linie), cub (punct); numărătoarea cu bile.",
        "**Simbol:** tabelul S | Z | U, apoi scrierea fără tabel și descompunerea 245 = 200 + 40 + 5.",
        "Insistați pe numerele cu 0 (306, 470, 800): sunt cele mai frecvente surse de greșeli.",
      ],
      intrebari: ["Câte zeci are o sută?", "Ce s-ar întâmpla dacă am uita cifra 0 din 306?", "Ce număr formezi dacă mai pui o placă de 100?"],
      verificare: ["Copilul formează cu blocuri un număr dictat și îl scrie.", "Spune valoarea fiecărei cifre dintr-un număr dat."],
      diferentiere: ["**Sprijin:** numere fără 0, cu blocuri concrete.", "**Extindere:** „Ce număr formezi cu 3 sute, 14 zeci și 2 unități?” (440 + 2 = 442)."],
      materiale: PROF_NUMERE_MATERIALE,
    },
  },
  {
    lectie: "c2-l07",
    rezumat: "Citim și scriem numerele până la 1000, cu cifre și cu litere.",
    obiective: ["să citești corect un număr de trei cifre", "să scrii cu litere numerele până la 1000", "să recunoști numărul scris cu litere"],
    descopera: { text: ["Pe un bilet de tren scrie: „trei sute patruzeci și unu”. Ce număr e? Citim pe rând: trei sute → 3 la sute; patruzeci → 4 la zeci; unu → 1 la unități. Numărul este 341."] },
    sectiuni: [
      {
        titlu: "1. Citim pe ordine",
        text: ["Citim întâi sutele, apoi zecile și unitățile, ca la numerele de două cifre: 527 → „cinci sute douăzeci și șapte”."],
        regula: "„o sută”, dar „două sute”, „trei sute”… (nu „doi sute”).",
      },
      {
        titlu: "2. Scriem cu litere",
        text: ["Sutele: o sută, două sute, trei sute, … nouă sute. Apoi scriem restul ca la numerele de două cifre: 615 → șase sute cincisprezece; 908 → nouă sute opt."],
        pasi: ["Scriu sutele.", "Scriu restul (zeci și unități) ca la numerele până la 100.", "Verific citind numărul cu voce tare."],
      },
      { titlu: "3. Numărul 1000", text: ["După 999 urmează **o mie**: 1000. Are patru cifre: 1 mie, 0 sute, 0 zeci, 0 unități."] },
    ],
    exemple: [
      { enunt: "Scrie cu litere: 204.", pasi: ["2 sute → două sute", "0 zeci, 4 unități → patru"], raspuns: "două sute patru" },
      { enunt: "Scrie cu cifre: opt sute nouăzeci.", pasi: ["8 sute, 9 zeci, 0 unități"], raspuns: "890" },
    ],
    deRetinut: ["Citim: sute, apoi zeci și unități.", "„o sută” și „două sute”.", "999 + 1 = 1000 (o mie)."],
    greseli: [
      { greseala: "Scrie „trei sute și patruzeci” în loc de „trei sute patruzeci”.", sfat: "„și” apare doar între zeci și unități (patruzeci și unu)." },
      { greseala: "„opt sute nouăzeci” → 8090.", sfat: "Scrieți întâi tabelul S | Z | U cu trei căsuțe." },
    ],
    jocAcasa: [{ titlu: "Numerele din casă", materiale: "bonuri, cărți, calendare", cum: "Căutați numere de trei cifre (pagini, prețuri, numere de casă) și citiți-le corect cu voce tare." }],
    profesori: {
      cumPredam: [
        "Asociem fiecare număr citit cu tabelul S | Z | U și cu blocurile: auzim „trei sute” → punem 3 plăci.",
        "Dictări scurte zilnice (5 numere), alternând cifre ↔ litere.",
        "Atenție la acord: „o sută / două sute”, „unu / una” (o sută unu).",
      ],
      intrebari: ["Ce auzi întâi când citești 527?", "Cum scrii „șase sute cinci”? Ce pui la zeci?"],
      verificare: ["Dictare de 5 numere cu 0 în interior (305, 470, 808)."],
      diferentiere: ["**Sprijin:** cartonașe „o sută… nouă sute” de așezat lângă numărul de două cifre.", "**Extindere:** „Scrie cu litere cel mai mare număr de trei cifre diferite.”"],
      materiale: PROF_NUMERE_MATERIALE,
    },
  },
  {
    lectie: "c2-l08",
    rezumat: "Aflăm vecinii unui număr (predecesorul și succesorul) și descompunem numerele în sute, zeci și unități.",
    obiective: ["să găsești numărul dinainte și numărul de după", "să descompui un număr: 465 = 400 + 60 + 5", "să compui un număr din descompunere"],
    descopera: {
      text: ["Pe stradă, casa cu numărul 300 are doi vecini: 299 (înainte) și 301 (după). Vecinii unui număr sunt cu 1 mai mic și cu 1 mai mare."],
      vizual: { m: { tip: "axa", de: 296, pana: 304, pas: 1, marcaj: 300 } },
    },
    sectiuni: [
      {
        titlu: "1. Predecesorul și succesorul",
        text: ["**Predecesorul** este numărul dinainte (scădem 1). **Succesorul** este numărul de după (adunăm 1)."],
        regula: "Vecinii lui n sunt n − 1 și n + 1.",
      },
      {
        titlu: "2. Vecini „cu surprize”",
        text: ["Când trecem peste un ordin, se schimbă mai multe cifre: după 399 urmează 400; înainte de 500 este 499."],
        vizual: { m: { tip: "numaratoare", tinta: 400, text: "" }, legenda: "399 + 1 = 400: 10 unități devin o zece, 10 zeci devin o sută" },
      },
      {
        titlu: "3. Descompunerea",
        text: ["Scriem numărul ca sumă de sute, zeci și unități: 465 = 400 + 60 + 5. Invers, din 300 + 8 compunem 308."],
      },
    ],
    exemple: [
      { enunt: "Vecinii lui 610?", pasi: ["610 − 1 = 609", "610 + 1 = 611"], raspuns: "609 și 611" },
      { enunt: "Descompune 907.", pasi: ["9 sute, 0 zeci, 7 unități"], raspuns: "907 = 900 + 7" },
      { enunt: "Vecinii lui 700?", pasi: ["700 − 1 = 699", "700 + 1 = 701"], raspuns: "699 și 701" },
    ],
    deRetinut: ["Predecesor = cu 1 mai mic; succesor = cu 1 mai mare.", "După …99 urmează o sută întreagă.", "Descompunere: sute + zeci + unități."],
    greseli: [
      { greseala: "Predecesorul lui 500 → 599 sau 4910.", sfat: "Numărați înapoi pe axă: 500, 499." },
      { greseala: "Descompune 465 ca 4 + 6 + 5.", sfat: "Fiecare cifră se scrie cu valoarea ei: 400, 60, 5." },
    ],
    jocAcasa: [{ titlu: "Vecinii de bloc", materiale: "cartonașe cu numere", cum: "Copilul trage un cartonaș și spune vecinii numărului. Bonus pentru numere ca 300, 459, 600." }],
    profesori: {
      cumPredam: [
        "Folosim axa numerelor (fragmente 0–1000 pe perete) și numărătoarea: adăugăm o bilă și „schimbăm” 10 bile într-una de pe tija următoare.",
        "Descompunerea se lucrează cu cartonașe-săgeată (cartonașele 400, 60, 5 suprapuse formează 465).",
      ],
      intrebari: ["Ce se întâmplă pe numărătoare când adaugi o bilă la 399?", "Cum scrii 840 ca sumă?"],
      verificare: ["Vecinii pentru 5 numere, dintre care 2 „cu surprize” (x00, x99)."],
      diferentiere: ["**Sprijin:** axa numerelor la vedere.", "**Extindere:** vecinii pari / impari ai unui număr; numerele dintre 395 și 405."],
      materiale: ["axa numerelor", "cartonașe-săgeată", "numărătoarea"],
    },
  },
  {
    lectie: "c2-l09",
    rezumat: "Comparăm și ordonăm numerele până la 1000, ordin cu ordin, începând cu sutele.",
    obiective: ["să compari două numere de trei cifre folosind <, >, =", "să ordonezi crescător și descrescător mai multe numere"],
    descopera: {
      text: ["Cine are mai mulți bani: Andrei cu 352 de lei sau Ioana cu 325 de lei? Amândoi au 3 sute. Comparăm zecile: Andrei 5, Ioana 2. Andrei are mai mulți: 352 > 325."],
      vizual: { m: { tip: "balanta", stanga: "352", dreapta: "325", valStanga: 352, valDreapta: 325 } },
    },
    sectiuni: [
      {
        titlu: "1. Comparăm ordin cu ordin",
        text: ["Comparăm întâi **sutele**. Dacă sunt egale, comparăm **zecile**. Dacă și ele sunt egale, comparăm **unitățile**."],
        pasi: ["Sute: care are mai multe?", "Dacă sunt egale → zecile.", "Dacă sunt egale → unitățile."],
        regula: "Un număr de trei cifre este mereu mai mare decât unul de două cifre: 100 > 99.",
      },
      {
        titlu: "2. Ordonăm",
        text: ["**Crescător** = de la cel mai mic la cel mai mare. **Descrescător** = de la cel mai mare la cel mai mic. Găsim întâi cel mai mic (sau cel mai mare) și îl tăiem din listă."],
      },
    ],
    exemple: [
      { enunt: "Compară 608 și 680.", pasi: ["Sute: 6 = 6", "Zeci: 0 < 8"], raspuns: "608 < 680" },
      { enunt: "Ordonează crescător: 431, 413, 341, 314.", pasi: ["3 sute: 314 și 341 (1 zece < 4 zeci).", "4 sute: 413 și 431."], raspuns: "314, 341, 413, 431" },
    ],
    deRetinut: ["Comparăm de la stânga la dreapta: sute, zeci, unități.", "Gura semnului < sau > se deschide spre numărul mai mare."],
    greseli: [
      { greseala: "Compară după ultima cifră: 299 > 301.", sfat: "Începeți mereu cu sutele." },
      { greseala: "La ordonare uită un număr.", sfat: "Tăiați numerele folosite și numărați-le la final." },
    ],
    jocAcasa: [{ titlu: "Războiul numerelor", materiale: "cartonașe cu cifre 0–9", cum: "Fiecare trage 3 cartonașe și formează un număr. Câștigă numărul mai mare; spuneți de ce, ordin cu ordin." }],
    profesori: {
      cumPredam: [
        "Comparăm întâi cu blocuri (cine are mai multe plăci de 100?), apoi pe axă, apoi doar cu cifrele.",
        "Balanța este o imagine bună pentru semnele <, >, =.",
      ],
      intrebari: ["Ce compari întâi? De ce nu unitățile?", "Când ai nevoie să compari zecile?"],
      verificare: ["Explică oral o comparație folosind „sute”, „zeci”, „unități”."],
      diferentiere: ["**Sprijin:** numerele scrise în tabelul S | Z | U, unul sub altul.", "**Extindere:** „Ce cifre pot pune în căsuță: 4□7 > 452?”"],
      materiale: ["balanța", "axa numerelor", "cartonașe cu cifre"],
    },
  },
  {
    lectie: "c2-l10",
    rezumat: "Numerele pare se pot împărți în perechi, cele impare nu. Recunoaștem paritatea după cifra unităților.",
    obiective: ["să recunoști numerele pare și impare", "să știi că paritatea depinde doar de cifra unităților", "să continui șiruri de numere pare sau impare"],
    descopera: {
      text: ["Copiii se așază în perechi pentru dans. Dacă sunt 8 copii, toți au pereche. Dacă sunt 9, unul rămâne singur. 8 este **par**, 9 este **impar**."],
      vizual: { m: { tip: "perechi", n: 9, simbol: "🧒" }, indiciu: 1 },
    },
    sectiuni: [
      {
        titlu: "1. Pare și impare",
        text: ["Numerele **pare** se termină în 0, 2, 4, 6, 8. Numerele **impare** se termină în 1, 3, 5, 7, 9."],
        regula: "Ne uităm doar la cifra unităților: 346 e par, 721 e impar.",
      },
      { titlu: "2. Din 2 în 2", text: ["Numerele pare cresc din 2 în 2: 340, 342, 344… La fel cele impare: 351, 353, 355…"] },
    ],
    exemple: [
      { enunt: "Este 578 par sau impar?", pasi: ["Cifra unităților este 8."], raspuns: "par" },
      { enunt: "Scrie numerele impare dintre 40 și 50.", pasi: ["Se termină în 1, 3, 5, 7, 9."], raspuns: "41, 43, 45, 47, 49" },
    ],
    deRetinut: ["Par: 0, 2, 4, 6, 8 la unități.", "Impar: 1, 3, 5, 7, 9 la unități."],
    greseli: [{ greseala: "Crede că 509 e par pentru că are 0.", sfat: "Doar ultima cifră contează." }],
    jocAcasa: [{ titlu: "Sosetele", materiale: "șosete", cum: "Numărați șosetele din coș și puneți-le în perechi. Numărul e par sau impar?" }],
    profesori: {
      cumPredam: ["**Concret:** formăm perechi cu obiecte. **Desen:** perechi încercuite. **Simbol:** regula ultimei cifre.", "Observăm pe tabla sutei că numerele pare formează coloane."],
      intrebari: ["De ce contează doar cifra unităților?", "Un număr par + 1 e par sau impar?"],
      verificare: ["Sortează 10 numere în două coloane: pare / impare."],
      diferentiere: ["**Sprijin:** obiecte de grupat în perechi.", "**Extindere:** par + par, impar + impar: ce obținem?"],
      materiale: ["jetoane", "tabla sutei"],
    },
  },
  {
    lectie: "c2-l11",
    rezumat: "Rotunjim un număr la cea mai apropiată zece sau sută (Nivel 2: peste programa obligatorie).",
    obiective: ["să găsești zecile (sutele) între care stă un număr", "să rotunjești la cea mai apropiată zece sau sută"],
    descopera: {
      text: ["Într-un tren sunt 47 de locuri libere. Când povestim acasă, spunem „cam 50 de locuri”. Am rotunjit: 47 este mai aproape de 50 decât de 40."],
      vizual: { m: { tip: "axa", de: 40, pana: 50, pas: 1, marcaj: 47 } },
    },
    sectiuni: [
      {
        titlu: "1. Cea mai apropiată zece",
        text: ["Așezăm numărul pe axă între două zeci întregi și vedem de care e mai aproape."],
        regula: "Dacă cifra unităților este 0–4, rotunjim în jos; dacă este 5–9, rotunjim în sus.",
      },
      { titlu: "2. Cea mai apropiată sută", text: ["La sute ne uităm la cifra zecilor. 362 este între 300 și 400; cifra zecilor este 6 (între 5 și 9), deci rotunjim în sus, la 400. 328 are 2 zeci, deci rotunjim în jos, la 300."] },
    ],
    exemple: [
      { enunt: "Rotunjește 83 la zeci.", pasi: ["83 este între 80 și 90.", "Cifra unităților e 3 → în jos."], raspuns: "80" },
      { enunt: "Rotunjește 450 la sute.", pasi: ["450 este exact la mijloc; cifra zecilor e 5 → în sus."], raspuns: "500" },
    ],
    deRetinut: ["0–4 → în jos, 5–9 → în sus."],
    greseli: [{ greseala: "Rotunjește 46 la 40.", sfat: "Desenați axa și măsurați „câți pași” până la 40 și până la 50." }],
    jocAcasa: [{ titlu: "Cam cât costă?", materiale: "bonuri de cumpărături", cum: "Rotunjiți prețurile la zeci și estimați totalul." }],
    profesori: {
      cumPredam: ["Lecția este de **Nivel 2**: se poate face cu grupele avansate sau ca pregătire pentru clasa a III-a.", "Folosiți axa numerelor și metafora „dealului”: numărul „se rostogolește” spre zecea cea mai apropiată."],
      intrebari: ["Între ce zeci stă numărul?", "De care e mai aproape?"],
      verificare: ["Rotunjește corect 5 numere la zeci, cu axa la vedere."],
      diferentiere: ["**Sprijin:** doar la zeci, cu axa.", "**Extindere:** estimarea rezultatului unei adunări (298 + 403 ≈ 700)."],
      materiale: ["axa numerelor"],
    },
  },
  {
    lectie: "c2-l12",
    rezumat: "Descoperim regula unui șir de numere și îl continuăm. Formăm numere cu proprietăți date.",
    obiective: ["să descoperi regula unui șir (+10, −5, +100…)", "să continui sau să completezi un șir", "să găsești cel mai mare / cel mai mic număr cu anumite cifre"],
    descopera: {
      text: ["Privește șirul: 120, 130, 140, … Fiecare număr este cu 10 mai mare decât cel dinainte. Regula este „+10”. Următorul număr este 150."],
      vizual: { m: { tip: "sir", elemente: [120, 130, 140, null, null] } },
    },
    sectiuni: [
      {
        titlu: "1. Descoperă regula",
        text: ["Comparăm doi vecini din șir: cu cât a crescut sau a scăzut? Verificăm regula și la următoarea pereche."],
        pasi: ["Calculează diferența dintre primele două numere.", "Verifică diferența la următoarele.", "Aplică regula mai departe."],
      },
      {
        titlu: "2. Cel mai mare, cel mai mic",
        text: ["Cu cifrele 3, 8, 1 formăm cel mai mare număr punând cifra cea mai mare la sute: 831. Cel mai mic: 138."],
        regula: "Cel mai mic număr de trei cifre nu poate începe cu 0.",
      },
    ],
    exemple: [
      { enunt: "Continuă: 500, 475, 450, …", pasi: ["500 − 475 = 25", "Regula: −25"], raspuns: "425, 400" },
      { enunt: "Cel mai mic număr de trei cifre diferite?", pasi: ["Sute: cea mai mică cifră nenulă, 1.", "Zeci: 0. Unități: 2."], raspuns: "102" },
    ],
    deRetinut: ["Regula se verifică la cel puțin două perechi.", "Cifra cea mai mare la sute → numărul cel mai mare."],
    greseli: [{ greseala: "Găsește regula doar din primele două numere și greșește.", sfat: "Verificați regula și la a doua pereche." }],
    jocAcasa: [{ titlu: "Eu fac șirul, tu ghicești regula", materiale: "hârtie", cum: "Pe rând, scrieți primele 3 numere ale unui șir; celălalt ghicește regula și îl continuă." }],
    profesori: {
      cumPredam: ["Folosim tabla sutei și axa pentru a „vedea” saltul constant.", "Copiii inventează șiruri pentru colegi: așa înțeleg că regula trebuie să fie aceeași peste tot."],
      intrebari: ["Cum ai găsit regula?", "Ce număr ar fi al 10-lea în șir?"],
      verificare: ["Continuă corect 3 șiruri cu reguli diferite (+10, −5, +100)."],
      diferentiere: ["**Sprijin:** șiruri cu +10 și +100 pe tabla sutei.", "**Extindere:** șiruri cu regulă care crește (+1, +2, +3…)."],
      materiale: ["tabla sutei", "axa numerelor", "cartonașe cu cifre"],
    },
  },
  {
    lectie: "c2-l14",
    rezumat: "Recapitulăm numerele până la 1000: formare, citire, scriere, vecini, comparare, ordonare, șiruri.",
    obiective: ["să verifici tot ce ai învățat despre numerele până la 1000"],
    descopera: { text: ["Hai să vedem ce știm despre numerele mari! Fiecare exercițiu de mai jos vine dintr-o lecție a capitolului."] },
    sectiuni: [{ titlu: "Ce recapitulăm", text: ["Sute, zeci, unități și cifra 0.", "Citire și scriere cu litere.", "Vecini și descompunere.", "Comparare și ordonare.", "Șiruri și numere cu proprietăți date."] }],
    exemple: [
      { enunt: "Scrie numărul: 6 sute, 0 zeci, 9 unități.", pasi: ["600 + 9"], raspuns: "609" },
      { enunt: "Compară 799 și 801.", pasi: ["Sute: 7 < 8"], raspuns: "799 < 801" },
    ],
    deRetinut: ["Tabelul S | Z | U te ajută la orice exercițiu cu numere mari."],
    greseli: [{ greseala: "Uită cifra 0.", sfat: "Scrie mereu trei căsuțe S | Z | U." }],
    jocAcasa: [{ titlu: "Quiz în familie", materiale: "nimic", cum: "Fiecare pune celorlalți o întrebare despre un număr ales (vecini, valoarea unei cifre, cu litere)." }],
    profesori: {
      cumPredam: ["Folosiți testul formativ pentru Cap. 1 și raportul pe teme; reluați doar lecțiile cu rezultate slabe."],
      intrebari: ["Ce lecție ți s-a părut cea mai grea?"],
      verificare: ["Testul formativ Cap. 1 (Start / Antrenament / Campion)."],
      diferentiere: ["**Sprijin:** reluați cu blocuri.", "**Extindere:** problemele de tip Campion."],
      materiale: ["testul formativ Cap. 1"],
    },
    recapituleaza: ["c2-l06", "c2-l07", "c2-l08", "c2-l09", "c2-l10", "c2-l12"],
  },
];
