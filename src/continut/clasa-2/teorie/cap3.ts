import type { LectieTeorie } from "@/domeniu/teorie";

/** Cap. 3 · Înmulțirea și împărțirea în concentrul 0–100 */
export const CAP3: LectieTeorie[] = [
  {
    lectie: "c2-l20",
    rezumat: "Înmulțirea este o adunare repetată de termeni egali: 4 grupe a câte 3 înseamnă 3 + 3 + 3 + 3 = 4 × 3.",
    obiective: ["să recunoști grupele egale", "să scrii o adunare repetată ca înmulțire", "să cunoști termenii: **factor × factor = produs**"],
    descopera: {
      text: ["La picnic sunt 4 farfurii și pe fiecare sunt câte 3 căpșuni. Câte căpșuni sunt? 3 + 3 + 3 + 3 = 12. Am adunat de 4 ori numărul 3. Scriem mai scurt: 4 × 3 = 12."],
      vizual: { m: { tip: "grupe", grupe: 4, cate: 3, simbol: "🍓" }, legenda: "4 grupe a câte 3" },
    },
    sectiuni: [
      {
        titlu: "1. Grupe egale",
        text: ["Putem înmulți doar când grupele au **același număr** de obiecte. 2 + 2 + 2 + 2 + 2 = 5 × 2 = 10."],
        regula: "„de 5 ori câte 2” se scrie 5 × 2.",
      },
      {
        titlu: "2. Rânduri și coloane",
        text: ["Bulinele așezate în rânduri egale formează un dreptunghi (o matrice): 3 rânduri a câte 5 buline = 3 × 5 = 15."],
        vizual: { m: { tip: "matrice", randuri: 3, coloane: 5 } },
      },
      {
        titlu: "3. Numele numerelor",
        text: ["**factor × factor = produs**: în 4 × 3 = 12, 4 și 3 sunt factori, 12 este produsul."],
      },
    ],
    exemple: [
      { enunt: "Scrie ca înmulțire: 5 + 5 + 5.", pasi: ["Numărul 5 apare de 3 ori."], raspuns: "3 × 5 = 15" },
      { enunt: "O bicicletă are 2 roți. Câte roți au 6 biciclete?", pasi: ["6 grupe a câte 2", "2 + 2 + 2 + 2 + 2 + 2 = 12", "6 × 2 = 12"], raspuns: "12 roți" },
    ],
    deRetinut: ["Înmulțirea = adunare repetată de termeni egali.", "factor × factor = produs."],
    greseli: [{ greseala: "Scrie 3 + 4 ca 3 × 4.", sfat: "Înmulțim doar când adunăm același număr de mai multe ori." }],
    jocAcasa: [{ titlu: "Grupe din bucătărie", materiale: "nasturi, pahare", cum: "Puneți câte 4 nasturi în 3 pahare. Copilul scrie adunarea și înmulțirea." }],
    profesori: {
      cumPredam: [
        "**Concret:** grupe egale de obiecte (farfurii, pahare). **Desen:** grupe încercuite, apoi matricea de buline. **Simbol:** adunarea repetată, apoi înmulțirea.",
        "Citim „4 × 3” ca „de 4 ori câte 3”, ca să legăm sensul de scriere.",
        "Matricea pregătește comutativitatea și tabla înmulțirii.",
      ],
      intrebari: ["Grupele sunt egale?", "Câte grupe? Câte în fiecare?"],
      verificare: ["Copilul desenează 3 × 4 și scrie adunarea repetată."],
      diferentiere: ["**Sprijin:** grupe cu obiecte reale.", "**Extindere:** probleme „câte picioare au 4 pisici și 3 găini?”."],
      materiale: ["jetoane", "farfurii de jucărie", "hârtie cu pătrățele pentru matrice"],
    },
  },
  {
    lectie: "c2-l21",
    rezumat: "Învățăm tabla înmulțirii cu 2, 3, 4, 5 și 10, cu ajutorul șirurilor de numere și al trucurilor.",
    obiective: ["să spui tabla înmulțirii cu 2, 3, 4, 5, 10", "să folosești ordinea factorilor (3 × 5 = 5 × 3)", "să rezolvi probleme simple de înmulțire"],
    descopera: {
      text: ["Numărăm din 5 în 5 ca pe ceas: 5, 10, 15, 20… Fiecare număr din acest șir este un rezultat din tabla lui 5: 4 × 5 = 20 înseamnă al patrulea număr din șir."],
      vizual: { m: { tip: "axa", de: 0, pana: 50, pas: 5 } },
    },
    sectiuni: [
      { titlu: "1. Tabla cu 2 și cu 10", text: ["× 2 înseamnă **dublul**: 7 × 2 = 14 (7 + 7).", "× 10: adăugăm un 0: 6 × 10 = 60."] },
      { titlu: "2. Tabla cu 5", text: ["Rezultatele se termină mereu în 0 sau 5. × 5 este jumătate din × 10: 8 × 10 = 80, deci 8 × 5 = 40."] },
      { titlu: "3. Tabla cu 4 și cu 3", text: ["× 4 = dublul dublului: 6 × 4 → 6 × 2 = 12, 12 × 2 = 24.", "× 3 = dublul + încă o dată: 7 × 3 = 14 + 7 = 21."] },
      {
        titlu: "4. Ordinea factorilor",
        text: ["Dacă rotim matricea de 3 rânduri a câte 5, obținem 5 rânduri a câte 3. Numărul de buline nu se schimbă: 3 × 5 = 5 × 3 = 15."],
        vizual: { m: { tip: "matrice", randuri: 3, coloane: 5, arataTotal: true } },
        regula: "Putem schimba ordinea factorilor: produsul rămâne același.",
      },
    ],
    exemple: [
      { enunt: "9 × 4 = ?", pasi: ["9 × 2 = 18", "18 × 2 = 36"], raspuns: "36" },
      { enunt: "Un caiet costă 5 lei. Cât costă 7 caiete?", pasi: ["7 × 5 = 35"], raspuns: "35 de lei" },
    ],
    deRetinut: ["× 2 = dublul; × 4 = dublul dublului; × 10 = adaug 0; × 5 = jumătate din × 10.", "3 × 5 = 5 × 3."],
    greseli: [{ greseala: "Confundă 4 × 3 cu 4 + 3.", sfat: "Citiți „de 4 ori câte 3” și desenați grupele." }],
    jocAcasa: [{ titlu: "Ceasul tablei lui 5", materiale: "un ceas cu limbi", cum: "Arătați spre o cifră de pe ceas; copilul spune câte minute înseamnă (cifra × 5)." }],
    profesori: {
      cumPredam: [
        "Construim fiecare tablă din numărarea din n în n (pe axă, cu sărituri) și din matrice.",
        "Învățăm întâi tablele „ușoare” (2, 5, 10), apoi derivăm: × 4 din × 2, × 3 din × 2 + încă o dată.",
        "Comutativitatea înjumătățește efortul: 3 × 8 se poate gândi ca 8 × 3.",
        "Fluența vine din exercițiu zilnic scurt (5 minute), nu din recitare.",
      ],
      intrebari: ["Cum afli 6 × 4 dacă știi 6 × 2?", "De ce rezultatele tablei lui 5 se termină în 0 sau 5?"],
      verificare: ["Răspunde corect la 10 înmulțiri amestecate în 2 minute."],
      diferentiere: ["**Sprijin:** axa cu săriturile la vedere.", "**Extindere:** tabla cu 6, 7, 8, 9 (lecția următoare)."],
      materiale: ["axa numerelor", "matrice de buline", "cartonașe cu înmulțiri"],
    },
  },
  {
    lectie: "c2-l22",
    rezumat: "Completăm tabla înmulțirii cu 6, 7, 8 și 9, folosind ce știm deja și trucuri ușoare.",
    obiective: ["să afli rezultatele tablei cu 6, 7, 8, 9", "să folosești strategii: din tabla lui 5, dublul, ordinea factorilor"],
    descopera: {
      text: ["Știi deja multe din tabla lui 7! 2 × 7 = 7 × 2, 5 × 7 = 7 × 5, 10 × 7 = 70. Rămân doar câteva rezultate noi de învățat."],
      vizual: { m: { tip: "matrice", randuri: 6, coloane: 7 } },
    },
    sectiuni: [
      { titlu: "1. Din tabla lui 5", text: ["6 × 7 = 5 × 7 + 1 × 7 = 35 + 7 = 42. Despărțim 6 grupe în 5 grupe și încă o grupă."] },
      { titlu: "2. Tabla lui 9 din tabla lui 10", text: ["7 × 9 = 7 × 10 − 7 = 70 − 7 = 63. Luăm 10 grupe și scoatem una."], regula: "La tabla lui 9, cifrele rezultatului au suma 9: 63 → 6 + 3 = 9." },
      { titlu: "3. Tabla lui 8 din tabla lui 4", text: ["6 × 8 = dublul lui 6 × 4: 24 + 24 = 48."] },
    ],
    exemple: [
      { enunt: "8 × 7 = ?", pasi: ["5 × 7 = 35", "3 × 7 = 21", "35 + 21 = 56"], raspuns: "56" },
      { enunt: "9 × 6 = ?", pasi: ["10 × 6 = 60", "60 − 6 = 54"], raspuns: "54" },
    ],
    deRetinut: ["Despart un factor: 6 × 7 = 5 × 7 + 7.", "× 9 = × 10 − o dată."],
    greseli: [{ greseala: "7 × 8 = 54.", sfat: "Verificați cu strategia: 5 × 8 + 2 × 8 = 40 + 16 = 56." }],
    jocAcasa: [{ titlu: "Bingo cu tabla înmulțirii", materiale: "foi cu tabel 3 × 3", cum: "Fiecare scrie 9 rezultate din tabla cu 6–9. Părintele strigă înmulțiri; cine are rezultatul îl taie." }],
    profesori: {
      cumPredam: ["Folosiți „tabla tablei” (tabelul 10 × 10) și colorați rezultatele deja cunoscute: rămân puține necunoscute.", "Strategiile de descompunere pregătesc proprietatea distributivității din clasele mari."],
      intrebari: ["Ce înmulțire știi deja care te ajută?", "Cum verifici 9 × 7?"],
      verificare: ["10 înmulțiri cu 6–9 corecte, cu explicarea strategiei la două dintre ele."],
      diferentiere: ["**Sprijin:** tabla tablei la vedere.", "**Extindere:** „Ce numere până la 100 apar de cele mai multe ori în tabla tablei?”"],
      materiale: ["tabla tablei 10 × 10", "matrice de buline"],
    },
  },
  {
    lectie: "c2-l23",
    rezumat: "Recapitulăm înmulțirea: adunarea repetată, tabla, ordinea factorilor și problemele.",
    obiective: ["să verifici tot ce știi despre înmulțire"],
    descopera: { text: ["Înmulțirea ne ajută să numărăm repede grupele egale. Hai să vedem cât de repede ești!"] },
    sectiuni: [{ titlu: "Ce recapitulăm", text: ["Grupele egale și adunarea repetată.", "Tabla înmulțirii.", "Ordinea factorilor.", "Ordinea efectuării operațiilor: întâi înmulțirea, apoi adunarea și scăderea."], regula: "În 3 + 4 × 2 calculăm întâi 4 × 2 = 8, apoi 3 + 8 = 11." }],
    exemple: [
      { enunt: "20 − 3 × 4 = ?", pasi: ["Întâi înmulțirea: 3 × 4 = 12", "20 − 12 = 8"], raspuns: "8" },
    ],
    deRetinut: ["Întâi × și :, apoi + și −."],
    greseli: [{ greseala: "Calculează de la stânga la dreapta: 20 − 3 = 17, 17 × 4.", sfat: "Subliniați întâi înmulțirea." }],
    jocAcasa: [{ titlu: "Cursa tablei", materiale: "cronometru", cum: "Câte înmulțiri corecte spui în 1 minut? Încearcă să-ți bați recordul zilnic." }],
    profesori: {
      cumPredam: ["Testul formativ Cap. 3 la nivelul fiecărui copil; reluați tablele nesigure."],
      intrebari: ["Care tablă ți se pare cea mai grea?"],
      verificare: ["Testul formativ Cap. 3."],
      diferentiere: ["**Sprijin:** tabla tablei.", "**Extindere:** probleme cu două operații."],
      materiale: ["testul formativ Cap. 3"],
    },
    recapituleaza: ["c2-l20", "c2-l21", "c2-l22"],
  },
  {
    lectie: "c2-l24",
    rezumat: "Împărțirea înseamnă să împărțim în mod egal. Este operația inversă înmulțirii.",
    obiective: ["să împarți obiecte în grupe egale", "să cunoști termenii: **deîmpărțit : împărțitor = cât**", "să afli câtul cu ajutorul tablei înmulțirii"],
    descopera: {
      text: ["Avem 12 bomboane și 3 copii. Le dăm pe rând câte una fiecăruia, până se termină. Fiecare copil primește 4 bomboane. Scriem: 12 : 3 = 4."],
      vizual: { m: { tip: "farfurii", total: 12, farfurii: 3, simbol: "🍬" } },
    },
    sectiuni: [
      {
        titlu: "1. Împărțirea în părți egale",
        text: ["„12 împărțit la 3” înseamnă: 12 obiecte în 3 grupe egale. Câte sunt în fiecare grupă?", "Împărțirea mai poate însemna: câte grupe de câte 3 putem face din 12? Tot 4."],
      },
      {
        titlu: "2. Legătura cu înmulțirea",
        text: ["Dacă 3 × 4 = 12, atunci 12 : 3 = 4 și 12 : 4 = 3. Ca să împart, caut în tabla înmulțirii: „ce număr înmulțit cu 3 dă 12?”"],
        regula: "Proba împărțirii: cât × împărțitor = deîmpărțit (4 × 3 = 12).",
      },
      { titlu: "3. Numele numerelor", text: ["**deîmpărțit : împărțitor = cât**. În 12 : 3 = 4, 12 este deîmpărțitul, 3 împărțitorul, 4 câtul."] },
    ],
    exemple: [
      { enunt: "35 : 5 = ?", pasi: ["Ce număr ori 5 dă 35?", "7 × 5 = 35"], raspuns: "7" },
      { enunt: "24 de elevi se așază câte 4 la o masă. Câte mese ocupă?", pasi: ["24 : 4 = 6", "Proba: 6 × 4 = 24"], raspuns: "6 mese" },
    ],
    deRetinut: ["Împărțirea = împărțire în mod egal.", "deîmpărțit : împărțitor = cât.", "Proba: cât × împărțitor = deîmpărțit."],
    greseli: [{ greseala: "Împarte inegal (5, 4, 3).", sfat: "Distribuiți câte unul pe rând, ca la cărți de joc." }],
    jocAcasa: [{ titlu: "Împărțim corect", materiale: "biscuiți, farfurii", cum: "Copilul împarte biscuiții la toți membrii familiei, câte unul pe rând, apoi scrie împărțirea." }],
    profesori: {
      cumPredam: [
        "**Concret:** distribuirea „câte unul pe rând” (sensul de partiție) și formarea grupelor (sensul de cuprindere).",
        "**Desen:** farfurii / cercuri cu puncte, apoi matricea citită pe rânduri și pe coloane.",
        "**Simbol:** familia de fapte: 3 × 4 = 12, 4 × 3 = 12, 12 : 3 = 4, 12 : 4 = 3.",
      ],
      intrebari: ["Câte primește fiecare?", "Ce înmulțire te ajută?"],
      verificare: ["Desenează și scrie împărțirea pentru o situație dată; face proba."],
      diferentiere: ["**Sprijin:** obiecte reale de distribuit.", "**Extindere:** 0 : 5, 5 : 5, 5 : 1 (observații)."],
      materiale: ["jetoane", "farfurii de hârtie", "tabla înmulțirii"],
    },
  },
  {
    lectie: "c2-l25",
    rezumat: "Jumătatea unui număr = numărul împărțit la 2. Sfertul = numărul împărțit la 4. Așa începem fracțiile!",
    obiective: ["să afli jumătatea și sfertul unui număr", "să legi jumătatea de împărțirea la 2 și sfertul de împărțirea la 4", "să afli dublul unui număr"],
    descopera: {
      text: ["Bunica a copt 8 clătite și le împarte frățește la 2 nepoți: fiecare primește **jumătate**, adică 8 : 2 = 4 clătite. Dacă erau 4 nepoți, fiecare primea **un sfert**: 8 : 4 = 2 clătite."],
      vizual: { m: { tip: "grupe", grupe: 4, cate: 2, simbol: "🥞" }, legenda: "un sfert din 8 = 2" },
    },
    sectiuni: [
      { titlu: "1. Jumătatea", text: ["Jumătatea unui număr înseamnă să-l împărțim în **2 părți egale**: jumătate din 10 este 10 : 2 = 5."], regula: "jumătatea lui n = n : 2" },
      { titlu: "2. Sfertul", text: ["Sfertul înseamnă **4 părți egale**: un sfert din 12 este 12 : 4 = 3. Sfertul este jumătatea jumătății: jumătate din 12 = 6, jumătate din 6 = 3."], regula: "sfertul lui n = n : 4" },
      { titlu: "3. Dublul", text: ["Dublul este opusul jumătății: dublul lui 7 este 7 × 2 = 14, iar jumătatea lui 14 este 7."] },
    ],
    exemple: [
      { enunt: "Cât este jumătate din 18?", pasi: ["18 : 2 = 9"], raspuns: "9" },
      { enunt: "Cât este un sfert din 20?", pasi: ["20 : 4 = 5", "sau: jumătate din 20 = 10, jumătate din 10 = 5"], raspuns: "5" },
    ],
    deRetinut: ["jumătate → : 2; sfert → : 4; dublu → × 2."],
    greseli: [{ greseala: "Confundă jumătatea cu dublul.", sfat: "Jumătatea e mai mică, dublul e mai mare." }],
    jocAcasa: [{ titlu: "Pizza familiei", materiale: "o pizza sau o foaie rotundă", cum: "Tăiați în 2, apoi în 4 părți egale. Câte felii primește fiecare din 4 persoane?" }],
    profesori: {
      cumPredam: [
        "Această lecție este **introducerea pentru capitolul 4 · Fracții**: jumătatea și sfertul apar întâi ca împărțire la 2 și la 4, apoi ca părți ale unui întreg (½, ¼).",
        "Folosiți obiecte divizibile (hârtie, fructe, pizza) și mulțimi de obiecte (8 bomboane).",
      ],
      intrebari: ["În câte părți egale împarți pentru un sfert?", "Cum afli sfertul dacă știi jumătatea?"],
      verificare: ["Află jumătatea și sfertul pentru 4 numere date, cu desen."],
      diferentiere: ["**Sprijin:** numere mici cu obiecte.", "**Extindere:** „jumătatea unui număr este 15; cât e numărul?”"],
      materiale: ["hârtie de pliat", "jetoane"],
    },
  },
  {
    lectie: "c2-l26",
    rezumat: "Rezolvăm probleme cu înmulțiri și împărțiri: grupe egale, „de câte ori mai mult” și „de câte ori mai puțin”.",
    obiective: ["să recunoști problemele de înmulțire și de împărțire", "să desenezi problema cu bare egale", "să rezolvi probleme cu „de n ori mai mult / mai puțin”"],
    descopera: {
      text: ["Ana are 6 abțibilduri. Vlad are de 3 ori mai multe. Desenăm bara Anei și pentru Vlad 3 bare la fel de lungi. Vlad are 3 × 6 = 18 abțibilduri."],
      vizual: { m: { tip: "bara", parti: [{ eticheta: "Ana", valoare: 6 }, { eticheta: "", valoare: 6 }, { eticheta: "", valoare: 6 }], total: 18 }, legenda: "Vlad: de 3 ori câte 6" },
    },
    sectiuni: [
      { titlu: "1. „De n ori mai mult” → înmulțim", text: ["„de 3 ori mai multe decât 6” = 3 × 6."] },
      { titlu: "2. „De n ori mai puțin” → împărțim", text: ["„de 3 ori mai puține decât 18” = 18 : 3 = 6."], regula: "„cu … mai mult” → adunare; „de … ori mai mult” → înmulțire." },
    ],
    exemple: [
      { enunt: "28 de flori se pun în 4 vaze, în mod egal. Câte flori sunt într-o vază?", pasi: ["28 : 4 = 7", "Proba: 7 × 4 = 28"], raspuns: "7 flori" },
      { enunt: "Un creion costă 4 lei. Un penar costă de 5 ori mai mult. Cât costă penarul?", pasi: ["5 × 4 = 20"], raspuns: "20 de lei" },
    ],
    deRetinut: ["„cu” → + sau −; „de … ori” → × sau :."],
    greseli: [{ greseala: "„de 3 ori mai mult” → adună 3.", sfat: "Desenați barele: de 3 ori înseamnă 3 bare la fel." }],
    jocAcasa: [{ titlu: "Cumpărături", materiale: "prețuri inventate", cum: "„Un suc costă 3 lei. Cât costă 6 sucuri?” Inventați pe rând probleme." }],
    profesori: {
      cumPredam: ["Modelul bară cu bare egale face diferența vizibilă între „cu 3 mai mult” (o bucată în plus) și „de 3 ori mai mult” (3 bare egale).", "Puneți în paralel câte o problemă din fiecare tip și discutați desenele."],
      intrebari: ["Spune „cu” sau „de … ori”?", "Câte bare desenezi?"],
      verificare: ["Sortează 6 enunțuri în: adunare / scădere / înmulțire / împărțire."],
      diferentiere: ["**Sprijin:** obiecte și bare pre-desenate.", "**Extindere:** probleme cu două operații (× și +)."],
      materiale: ["benzi de hârtie", "fișe cu probleme"],
    },
  },
  {
    lectie: "c2-l27",
    rezumat: "Recapitulăm împărțirea: împărțirea în mod egal, legătura cu înmulțirea, jumătatea, sfertul și problemele.",
    obiective: ["să verifici tot ce știi despre împărțire"],
    descopera: { text: ["Împărțirea și înmulțirea sunt o echipă: dacă știi tabla înmulțirii, știi și împărțirea!"] },
    sectiuni: [{ titlu: "Ce recapitulăm", text: ["Termenii împărțirii.", "Câtul aflat din tabla înmulțirii.", "Proba împărțirii.", "Jumătatea, sfertul, dublul.", "Problemele cu „de câte ori”."] }],
    exemple: [{ enunt: "63 : 7 = ?", pasi: ["9 × 7 = 63"], raspuns: "9" }],
    deRetinut: ["cât × împărțitor = deîmpărțit"],
    greseli: [{ greseala: "Nu verifică împărțirea.", sfat: "Proba cu înmulțirea durează 5 secunde." }],
    jocAcasa: [{ titlu: "Familii de fapte", materiale: "cartonașe", cum: "Din 3 numere (6, 7, 42) copilul scrie 2 înmulțiri și 2 împărțiri." }],
    profesori: {
      cumPredam: ["Testul formativ Cap. 3 acoperă înmulțirea și împărțirea."],
      intrebari: ["Ce înmulțire folosești pentru 56 : 8?"],
      verificare: ["Testul formativ Cap. 3."],
      diferentiere: ["**Sprijin:** tabla tablei.", "**Extindere:** probleme cu rest (pregătire pentru clasa a III-a)."],
      materiale: ["testul formativ Cap. 3"],
    },
    recapituleaza: ["c2-l24", "c2-l25", "c2-l26"],
  },
];
