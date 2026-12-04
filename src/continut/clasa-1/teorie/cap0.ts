import type { LectieTeorie } from "@/domeniu/teorie";

export const MAT_NUMERE = ["obiecte mărunte (castane, nasturi, bețișoare)", "cadrul de 10 desenat pe carton", "bețișoare legate câte 10 (mănunchiuri)", "cartonașe cu cifre 0–9", "axa numerelor lipită pe bancă"];

/** Cap. 0 · Recapitulare: numerele 0–31 */
export const CAP0: LectieTeorie[] = [
  {
    lectie: "c1-l01",
    rezumat: "Numărăm obiecte până la 10, scriem cifrele și arătăm numerele pe degete (Finger Math).",
    obiective: ["să numeri corect obiectele până la 10 (și mai departe, până la 20)", "să scrii cifra potrivită unui grup de obiecte", "să arăți un număr pe degetele mâinii drepte"],
    descopera: {
      text: [
        "Pe masă sunt câteva mere. Le atingem pe rând și spunem: unu, doi, trei, patru, cinci, șase. Ultimul număr spus ne arată **câte sunt**: 6 mere.",
        "Cinci se recunoaște dintr-o privire: o mână întreagă. Șase este „cinci și încă unu”.",
      ],
      vizual: { m: { tip: "obiecte", elemente: ["🍎", "🍎", "🍎", "🍎", "🍎", "🍎"] }, legenda: "6 mere: cinci și încă unul" },
    },
    sectiuni: [
      {
        titlu: "1. Numărăm cu degetul",
        text: ["Atingem fiecare obiect **o singură dată** și spunem câte un număr. Nu sărim niciun obiect și nu numărăm de două ori același obiect."],
        pasi: ["Pune degetul pe primul obiect și spune „unu”.", "Mută degetul pe următorul și spune numărul următor.", "Ultimul număr spus îți arată câte obiecte sunt."],
        regula: "Ultimul număr spus = câte obiecte sunt în total.",
      },
      {
        titlu: "2. Cifrele de la 0 la 9 și numărul 10",
        text: ["Avem zece cifre: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Cu ele scriem toate numerele. **0** înseamnă „niciun obiect”. **10** se scrie cu două cifre: 1 și 0."],
      },
      {
        titlu: "3. Numerele pe degete (Finger Math)",
        text: ["Pe mâna **dreaptă** arătăm unitățile: fiecare deget mic valorează 1, iar degetul mare valorează 5. Așa, 7 înseamnă degetul mare (5) și două degete (2)."],
        vizual: { m: { tip: "degete", valoare: 7, doarDreapta: true }, legenda: "7 = degetul mare (5) + 2 degete" },
        regula: "Degetul mare de la mâna dreaptă valorează 5.",
      },
    ],
    exemple: [
      { enunt: "Câte steluțe sunt?", vizual: { m: { tip: "obiecte", elemente: ["⭐", "⭐", "⭐", "⭐", "⭐", "⭐", "⭐", "⭐"] } }, pasi: ["Numărăm: 1, 2, 3, 4, 5 (o mână), 6, 7, 8."], raspuns: "8 steluțe" },
      { enunt: "Cum arăți 9 pe degete?", pasi: ["9 = 5 + 4", "Degetul mare (5) și toate cele patru degete mici (4)."], raspuns: "mâna dreaptă: degetul mare și patru degete" },
    ],
    deRetinut: ["Atingem fiecare obiect o singură dată.", "0 înseamnă niciun obiect.", "Mâna dreaptă: degetul mare = 5, celelalte = câte 1."],
    greseli: [
      { greseala: "Numără de două ori același obiect sau sare peste unul.", sfat: "Mutați obiectul numărat într-o parte (sau tăiați-l pe fișă) după ce l-ați spus." },
      { greseala: "Scrie 6 și 9 sau 2 și 5 în oglindă.", sfat: "Exersați cifrele pe nisip sau pe tablă mare, cu săgeata de pornire desenată." },
    ],
    jocAcasa: [{ titlu: "Cine găsește mai repede?", materiale: "obiecte din casă", cum: "Părintele spune un număr (de exemplu 7), copilul aduce exact atâtea linguri, nasturi sau jucării și le numără cu voce tare." }],
    profesori: {
      cumPredam: [
        "**Concret:** numărare cu obiecte reale, mutate dintr-o parte în alta; apoi grupuri recunoscute dintr-o privire (2, 3, 5) fără numărare.",
        "**Desen:** cadrul de 10 (două rânduri de câte 5) și puncte pe zar; copiii desenează atâtea buline câte spune numărul.",
        "**Simbol:** cifra scrisă și numărul arătat pe degete (Finger Math, mâna dreaptă).",
        "Insistați pe 5 ca „ancoră”: 6 = 5 + 1, 7 = 5 + 2, 8 = 5 + 3, 9 = 5 + 4. Pregătește calculul mintal fără numărare unu câte unu.",
      ],
      intrebari: ["Cum ai știut că sunt 8 fără să le numeri pe toate?", "Ce înseamnă 0?", "Cu cât este 7 mai mare decât 5?"],
      verificare: ["Copilul numără corect 10–15 obiecte împrăștiate.", "Arată pe degete numerele dictate (0–9), fără să numere degetele."],
      diferentiere: ["**Sprijin:** obiecte așezate în linie, numărare până la 5, apoi până la 10.", "**Extindere:** numărare până la 20 în grupe de câte 5; „câte mai trebuie ca să fie 10?”."],
      materiale: MAT_NUMERE,
    },
  },
  {
    lectie: "c1-l02",
    rezumat: "Numerele de la 10 la 31 au două cifre: **zeci** și **unități**. 10 unități se leagă într-o zece.",
    obiective: ["să știi că 10 unități formează o zece", "să formezi numere până la 31 din zeci și unități", "să spui câte zeci și câte unități are un număr"],
    descopera: {
      text: [
        "Avem 14 bețișoare. Legăm 10 dintre ele cu un elastic: avem **o zece** (un mănunchi) și 4 bețișoare libere, adică 4 **unități**.",
        "Așa se scrie 14: cifra 1 arată zecea, cifra 4 arată unitățile.",
      ],
      vizual: { m: { tip: "numaratoare", tinta: 14, text: "" }, legenda: "14 = 1 zece și 4 unități" },
    },
    sectiuni: [
      {
        titlu: "1. Zece unități fac o zece",
        text: ["Când avem 10 unități, le legăm într-o zece. Numerele de la 11 la 19 au o zece și câteva unități: 11, 12, 13, …, 19."],
        regula: "10 unități = 1 zece",
      },
      {
        titlu: "2. Două zeci, trei zeci",
        text: ["Două mănunchiuri de câte 10 fac **20** (douăzeci). Trei mănunchiuri fac **30**. Numărul 31 are 3 zeci și 1 unitate."],
        pasi: ["Numără mănunchiurile: acestea sunt zecile.", "Numără bețișoarele libere: acestea sunt unitățile.", "Scrie întâi cifra zecilor, apoi cifra unităților."],
      },
      {
        titlu: "3. Locul cifrei contează",
        text: ["În 21, cifra 2 arată 2 zeci (adică 20), iar cifra 1 arată o unitate. În 12 este invers: o zece și 2 unități. 21 și 12 sunt numere diferite!"],
      },
    ],
    exemple: [
      { enunt: "Ce număr are 2 zeci și 7 unități?", pasi: ["2 zeci = 20", "20 + 7 = 27"], raspuns: "27" },
      { enunt: "Câte zeci și câte unități are 30?", pasi: ["30 = 3 zeci", "Unități libere: niciuna."], raspuns: "3 zeci și 0 unități" },
    ],
    deRetinut: ["10 unități = 1 zece.", "Scriem întâi zecile, apoi unitățile.", "12 și 21 nu sunt același număr."],
    greseli: [
      { greseala: "Scrie „doisprezece” ca 21.", sfat: "Spuneți numărul pe componente: „o zece și două unități” → 12." },
      { greseala: "Crede că în 25 cifra 2 valorează 2.", sfat: "Întrebați „2 ce?” — 2 zeci, adică 20." },
    ],
    jocAcasa: [{ titlu: "Mănunchiuri de 10", materiale: "bețe de chibrit fără gămălie sau paie, elastice", cum: "Copilul primește o grămadă (de exemplu 23). Face mănunchiuri de câte 10 și spune: „2 zeci și 3 unități, adică 23”." }],
    profesori: {
      cumPredam: [
        "**Concret:** gruparea câte 10 cu bețișoare și elastic; schimbul „10 unități pe 1 zece”.",
        "**Desen:** bara (zecea) și punctul (unitatea); numărătoarea cu bile, tijele Z și U.",
        "**Simbol:** tabelul Z | U, apoi scrierea fără tabel și descompunerea 23 = 20 + 3.",
        "Lucrați intens cu perechile inversate (12/21, 13/31): sunt sursa celor mai multe confuzii.",
      ],
      intrebari: ["De ce legăm câte 10?", "Ce număr formăm dacă mai adăugăm un bețișor la 19?", "Cu ce seamănă și cu ce diferă 13 și 31?"],
      verificare: ["Copilul formează cu bețișoare un număr dictat (11–31).", "Citește un număr și spune câte zeci și câte unități are."],
      diferentiere: ["**Sprijin:** doar numerele 10–20, cu materiale.", "**Extindere:** „Câte zeci întregi are 31? Câte îi lipsesc până la 4 zeci?”."],
      materiale: MAT_NUMERE,
    },
  },
  {
    lectie: "c1-l03",
    rezumat: "Fiecare număr are un **vecin dinainte** (predecesorul, cu 1 mai mic) și un **vecin de după** (succesorul, cu 1 mai mare).",
    obiective: ["să găsești vecinii unui număr", "să așezi numerele pe axa numerelor", "să continui un șir de numere"],
    descopera: {
      text: ["Pe o stradă, casele au numere la rând. Casa 15 are în stânga casa 14 și în dreapta casa 16. Acestea sunt **vecinii** lui 15."],
      vizual: { m: { tip: "axa", de: 12, pana: 18, pas: 1, marcaj: 15 }, legenda: "14 < 15 < 16" },
    },
    sectiuni: [
      {
        titlu: "1. Predecesorul și succesorul",
        text: ["**Predecesorul** este numărul care vine imediat înainte: îl aflăm scăzând 1. **Succesorul** este numărul care vine imediat după: îl aflăm adunând 1."],
        regula: "Predecesorul = cu 1 mai mic; succesorul = cu 1 mai mare.",
      },
      {
        titlu: "2. Axa numerelor",
        text: ["Axa numerelor este o linie pe care numerele stau în ordine, la distanțe egale. Spre dreapta numerele cresc, spre stânga scad. Un pas la dreapta = +1, un pas la stânga = −1."],
      },
      {
        titlu: "3. Șiruri de numere",
        text: ["Într-un șir, numerele se schimbă mereu la fel: 10, 11, 12, 13 (crește cu 1) sau 20, 18, 16, 14 (scade cu 2). Găsim regula și continuăm."],
        pasi: ["Uită-te la primele două numere: cu cât s-a schimbat?", "Verifică regula la următoarele.", "Continuă șirul cu aceeași regulă."],
      },
    ],
    exemple: [
      { enunt: "Care sunt vecinii lui 20?", pasi: ["20 − 1 = 19", "20 + 1 = 21"], raspuns: "19 și 21" },
      { enunt: "Continuă șirul: 3, 5, 7, 9, …", pasi: ["De la un număr la altul crește cu 2.", "9 + 2 = 11"], raspuns: "11" },
    ],
    deRetinut: ["Vecinii unui număr: cu 1 mai mic și cu 1 mai mare.", "Pe axă, spre dreapta numerele cresc.", "Într-un șir căutăm regula."],
    greseli: [
      { greseala: "Spune că vecinul lui 20 este 30.", sfat: "Pe axă, vecinii sunt chiar alături: un singur pas." },
      { greseala: "Predecesorul lui 10 este scris 0.", sfat: "Numărați înapoi pe axă de la 10: un pas la stânga este 9." },
    ],
    jocAcasa: [{ titlu: "Șotronul numerelor", materiale: "cretă, curte sau hol", cum: "Desenați pe jos o axă de la 0 la 20. Copilul sare pe numărul spus și strigă vecinii lui." }],
    profesori: {
      cumPredam: [
        "**Concret:** copiii stau în rând cu cartonașe; „cine e vecinul lui 14?” se ridică doi copii.",
        "**Desen:** axa numerelor pe bancă; săgeți de +1 și −1.",
        "**Simbol:** scrierea 14 < 15 < 16 și a șirurilor cu regulă.",
        "Folosiți termenii „vecinul dinainte/de după” înainte de „predecesor/succesor”.",
      ],
      intrebari: ["Ce număr nu are predecesor printre numerele naturale?", "Cum afli vecinii fără axă?", "Ce regulă are șirul 30, 25, 20?"],
      verificare: ["Copilul scrie vecinii pentru 5 numere dictate.", "Completează un șir cu numerele lipsă."],
      diferentiere: ["**Sprijin:** axa desenată 0–20 sub ochi.", "**Extindere:** șiruri cu pași de 2, 5 și 10, crescătoare și descrescătoare."],
      materiale: MAT_NUMERE,
    },
  },
  {
    lectie: "c1-l04",
    rezumat: "Comparăm numere cu semnele **<**, **>** și **=**, apoi le ordonăm crescător sau descrescător.",
    obiective: ["să compari două numere până la 31", "să folosești corect semnele <, >, =", "să ordonezi mai multe numere"],
    descopera: {
      text: ["Ana are 12 bile, Radu are 21. Cine are mai multe? Comparăm întâi zecile: Radu are 2 zeci, Ana doar una. Deci 12 < 21."],
      vizual: { m: { tip: "balanta", stanga: "12", dreapta: "21", valStanga: 12, valDreapta: 21 }, legenda: "Talerul mai greu coboară: 12 < 21" },
    },
    sectiuni: [
      {
        titlu: "1. Semnele de comparare",
        text: ["**<** se citește „mai mic decât”, **>** „mai mare decât”, **=** „egal cu”. Vârful semnului arată mereu spre numărul mai mic."],
        regula: "Gura deschisă a semnului „mănâncă” numărul mai mare.",
      },
      {
        titlu: "2. Cum comparăm",
        text: ["Comparăm întâi **zecile**. Dacă zecile sunt egale, comparăm **unitățile**."],
        pasi: ["Câte zeci are fiecare număr?", "Dacă zecile sunt la fel, compară unitățile.", "Scrie semnul cu vârful spre numărul mai mic."],
      },
      {
        titlu: "3. Ordonăm",
        text: ["**Crescător** înseamnă de la cel mai mic la cel mai mare (urcăm scările). **Descrescător** înseamnă de la cel mai mare la cel mai mic (coborâm)."],
      },
    ],
    exemple: [
      { enunt: "Compară 27 și 24.", pasi: ["Zecile sunt egale: 2 și 2.", "Unitățile: 7 > 4."], raspuns: "27 > 24" },
      { enunt: "Ordonează crescător: 19, 9, 30, 13.", pasi: ["Cel mai mic: 9 (nu are zeci).", "Apoi 13, 19 (o zece), apoi 30."], raspuns: "9, 13, 19, 30" },
    ],
    deRetinut: ["Comparăm întâi zecile, apoi unitățile.", "Vârful semnului arată spre numărul mai mic.", "Crescător = de la mic la mare."],
    greseli: [
      { greseala: "Spune că 9 > 13 pentru că 9 este o cifră „mare”.", sfat: "Numărul cu zeci este mai mare decât cel fără zeci; arătați pe axă." },
      { greseala: "Inversează semnele < și >.", sfat: "Desenați „gura” care mănâncă numărul mai mare sau citiți semnul de la stânga la dreapta." },
    ],
    jocAcasa: [{ titlu: "Bătălia cărților", materiale: "cartonașe cu numere 0–31", cum: "Fiecare jucător întoarce o carte; cine are numărul mai mare câștigă perechea și spune propoziția „21 este mai mare decât 12”." }],
    profesori: {
      cumPredam: [
        "**Concret:** comparare cu mănunchiuri de bețișoare: mai întâi mănunchiurile (zecile).",
        "**Desen:** balanța și axa (mai la dreapta = mai mare).",
        "**Simbol:** semnele <, >, = și scrierea șirurilor ordonate.",
        "Cereți mereu propoziția completă: „27 este mai mare decât 24”, nu doar semnul.",
      ],
      intrebari: ["De ce comparăm întâi zecile?", "Ce număr este între 15 și 17?", "Cum arată un șir descrescător?"],
      verificare: ["Copilul pune semnul corect la 8 perechi.", "Ordonează 5 numere crescător și descrescător."],
      diferentiere: ["**Sprijin:** comparare cu materiale și axă.", "**Extindere:** „Ce cifră poate fi în locul pătratului: 2□ > 27?”."],
      materiale: MAT_NUMERE,
    },
  },
  {
    lectie: "c1-l05",
    rezumat: "Numerele **pare** se pot împărți în perechi fără rest; la cele **impare** rămâne unul singur.",
    obiective: ["să recunoști numerele pare și impare", "să știi că ultima cifră decide paritatea", "să numeri din 2 în 2"],
    descopera: {
      text: ["Copiii se țin de mână câte doi. Dacă sunt 8 copii, toți au pereche: 8 este **par**. Dacă sunt 7, unul rămâne singur: 7 este **impar**."],
      vizual: { m: { tip: "perechi", n: 7, simbol: "🧒" }, legenda: "7 copii: unul rămâne fără pereche" },
    },
    sectiuni: [
      {
        titlu: "1. Perechi",
        text: ["Grupăm obiectele câte două. Dacă nu rămâne niciunul singur, numărul este par. Dacă rămâne unul, numărul este impar."],
      },
      {
        titlu: "2. Ultima cifră",
        text: ["Numerele pare se termină în 0, 2, 4, 6, 8. Numerele impare se termină în 1, 3, 5, 7, 9."],
        regula: "Pare: 0, 2, 4, 6, 8 la final. Impare: 1, 3, 5, 7, 9 la final.",
      },
      {
        titlu: "3. Din 2 în 2",
        text: ["Numărând din 2 în 2 de la 0 obținem numerele pare: 0, 2, 4, 6, 8, 10, 12… De la 1 obținem numerele impare: 1, 3, 5, 7, 9…"],
      },
    ],
    exemple: [
      { enunt: "Este 18 par sau impar?", pasi: ["Ultima cifră este 8.", "8 este cifră pară."], raspuns: "par" },
      { enunt: "Scrie numerele impare dintre 20 și 30.", pasi: ["Se termină în 1, 3, 5, 7, 9."], raspuns: "21, 23, 25, 27, 29" },
    ],
    deRetinut: ["Par = toți au pereche.", "Ne uităm doar la ultima cifră.", "Pare și impare alternează: par, impar, par…"],
    greseli: [{ greseala: "Spune că 21 este par pentru că 2 este par.", sfat: "Acoperiți cifra zecilor cu degetul: decide doar ultima cifră." }],
    jocAcasa: [{ titlu: "Ciorapii perechi", materiale: "șosete din coșul de rufe", cum: "Copilul face perechi și spune dacă numărul de șosete este par sau impar." }],
    profesori: {
      cumPredam: [
        "**Concret:** copiii se grupează câte doi; obiectele se așază în perechi.",
        "**Desen:** buline pe două rânduri (cadrul de 10 completat pe coloane).",
        "**Simbol:** lista cifrelor pare/impare și numărarea din 2 în 2.",
      ],
      intrebari: ["De ce 0 este par?", "Ce urmează după un număr impar?", "Câte numere pare sunt de la 1 la 10?"],
      verificare: ["Copilul sortează 10 cartonașe în pare și impare.", "Continuă șirul 2, 4, 6, … până la 20."],
      diferentiere: ["**Sprijin:** perechi cu obiecte până la 10.", "**Extindere:** „Ce obții dacă aduni două numere impare?”."],
      materiale: MAT_NUMERE,
    },
  },
  {
    lectie: "c1-l06",
    rezumat: "Numerele **ordinale** arată locul într-un șir: primul, al doilea, al treilea…",
    obiective: ["să spui locul unui obiect într-un șir", "să numeri de la stânga și de la dreapta", "să folosești cuvintele primul, ultimul, al câtelea"],
    descopera: {
      text: ["La o cursă, mașinuțele trec linia de sosire pe rând. Prima care ajunge este **prima**, următoarea este **a doua**, apoi **a treia**. Spunem locul, nu câte sunt."],
      vizual: { m: { tip: "obiecte", elemente: ["🚗", "🐞", "⭐", "🎈", "🐟"] }, legenda: "Numărând de la stânga, ⭐ este al treilea" },
    },
    sectiuni: [
      {
        titlu: "1. Câte? și Al câtelea?",
        text: ["„Câte sunt?” cere un număr: 5. „Al câtelea este?” cere un loc: al cincilea. Numerele ordinale arată ordinea."],
      },
      {
        titlu: "2. De unde începem?",
        text: ["Locul depinde de unde începem să numărăm. Într-un șir de 5, cel de la stânga este primul dacă numărăm de la stânga, dar al cincilea dacă numărăm de la dreapta."],
        regula: "Întâi stabilim de unde numărăm.",
      },
    ],
    exemple: [
      { enunt: "În șirul 🍎 🍓 🍪 🎈, al câtelea este 🍪 de la stânga?", pasi: ["Primul 🍎, al doilea 🍓, al treilea 🍪."], raspuns: "al treilea" },
      { enunt: "Același 🍪 numărat de la dreapta?", pasi: ["Primul 🎈, al doilea 🍪."], raspuns: "al doilea" },
    ],
    deRetinut: ["Primul, al doilea, al treilea… arată locul.", "Locul depinde de unde începi să numeri.", "Ultimul este cel de la capătul șirului."],
    greseli: [{ greseala: "Răspunde „3” la întrebarea „al câtelea?”.", sfat: "Cereți propoziția întreagă: „este al treilea”." }],
    jocAcasa: [{ titlu: "Trenulețul", materiale: "jucării", cum: "Așezați jucăriile în rând. Părintele întreabă „Cine este al patrulea?”, apoi copilul pune întrebări părintelui." }],
    profesori: {
      cumPredam: [
        "**Concret:** copiii stau la rând; „al câtelea este Matei?”, numărând din ambele capete.",
        "**Desen:** șiruri de obiecte desenate, cu săgeata de pornire.",
        "**Simbol:** scrierea cu litere a numeralelor ordinale (al doilea, a doua).",
      ],
      intrebari: ["De ce se schimbă locul când numărăm din partea cealaltă?", "Cine este ultimul?", "Câți sunt înaintea celui de-al patrulea?"],
      verificare: ["Copilul răspunde corect la 5 întrebări despre loc, din ambele direcții."],
      diferentiere: ["**Sprijin:** șiruri de 3–5 obiecte, doar de la stânga.", "**Extindere:** „Câți sunt între al doilea și al șaselea?”."],
      materiale: ["jucării mici de așezat în rând", "cartonașe cu ordinalele scrise"],
    },
  },
];
