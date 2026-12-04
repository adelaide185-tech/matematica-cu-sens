import type { LectieTeorie } from "@/domeniu/teorie";

const MAT_GEO = ["forme decupate din carton", "bețișoare și plastilină", "obiecte din clasă (cutii, mingi, conserve)", "corpuri geometrice din lemn sau plastic", "fir de sfoară"];

/** Cap. 6 · Orientare și geometrie */
export const CAP6: LectieTeorie[] = [
  {
    lectie: "c1-l38",
    rezumat: "Spunem unde se află un obiect: **sus/jos, stânga/dreapta, între**, și dacă este **în interiorul** sau **în exteriorul** unei figuri.",
    obiective: ["să folosești corect stânga, dreapta, între", "să recunoști interiorul, exteriorul și frontiera", "să descrii drumul unui obiect"],
    descopera: {
      text: ["Pe raft stau trei jucării: ursulețul, mingea și mașinuța. Mingea este **între** ursuleț și mașinuță. Ursulețul este **la stânga** mingii."],
      vizual: { m: { tip: "pozitie", forma: "cerc", unde: "interior", simbol: "⭐" }, legenda: "Steaua este în interiorul cercului" },
    },
    sectiuni: [
      {
        titlu: "1. Stânga și dreapta",
        text: ["Mâna cu care scrii (de obicei dreapta) ne ajută să ne amintim. Pe foaie, stânga este partea unde începem să scriem."],
        regula: "„La stânga lui” = imediat în partea stângă.",
      },
      {
        titlu: "2. Interior, exterior, frontieră",
        text: ["Interiorul unei figuri este înăuntru. Exteriorul este afară. Frontiera este chiar linia figurii (marginea)."],
      },
    ],
    exemple: [
      { enunt: "Unde este steaua?", vizual: { m: { tip: "pozitie", forma: "patrat", unde: "exterior", simbol: "⭐" } }, pasi: ["Steaua nu este înăuntrul pătratului."], raspuns: "în exterior" },
      { enunt: "Cine este între 🐞 și 🎈 în șirul 🐞 🍎 🎈?", pasi: ["La mijloc, cu un vecin în fiecare parte."], raspuns: "🍎" },
    ],
    deRetinut: ["Stânga, dreapta, între, sus, jos.", "Interior = înăuntru; exterior = afară; frontieră = marginea."],
    greseli: [{ greseala: "Confundă stânga cu dreapta când se uită la cineva din față.", sfat: "Stăm cu spatele la desen sau cu același sens ca personajul; lipiți un abțibild pe mâna dreaptă." }],
    jocAcasa: [{ titlu: "Comoara ascunsă", materiale: "o jucărie", cum: "Ascundeți jucăria și dați indicații: „trei pași înainte, apoi la stânga, sub masă”. Apoi schimbați rolurile." }],
    profesori: {
      cumPredam: [
        "**Concret:** jocuri de mișcare (Simon spune: mâna stângă sus), cercuri de sfoară pe podea pentru interior/exterior.",
        "**Desen:** fișe cu obiecte de plasat după instrucțiuni.",
        "**Simbol:** vocabularul pozițiilor, scris și citit.",
      ],
      intrebari: ["Ce se află la dreapta ta?", "Poate un obiect să fie și în interior, și în exterior?"],
      verificare: ["Copilul așază 5 obiecte după indicații orale."],
      diferentiere: ["**Sprijin:** doar sus/jos și interior/exterior.", "**Extindere:** trasee pe rețea (2 pătrățele la dreapta, 1 în sus)."],
      materiale: MAT_GEO,
    },
  },
  {
    lectie: "c1-l39",
    rezumat: "Liniile pot fi **drepte**, **curbe** sau **frânte**; pot fi deschise sau închise; o linie dreaptă poate sta orizontal, vertical sau oblic.",
    obiective: ["să recunoști linia dreaptă, curbă și frântă", "să deosebești linia deschisă de cea închisă", "să spui cum este așezată o linie dreaptă"],
    descopera: {
      text: ["Șarpele face o linie curbă. Fulgerul face o linie frântă (din bucăți drepte, cu colțuri). Rigla trasează o linie dreaptă."],
      vizual: { m: { tip: "traseu", fel: "franta", orientare: "orizontala" }, legenda: "linie frântă" },
    },
    sectiuni: [
      {
        titlu: "1. Dreaptă, curbă, frântă",
        text: ["**Dreapta** se trasează cu rigla. **Curba** este rotunjită, fără colțuri. **Frânta** este formată din linii drepte care fac colțuri."],
        vizual: { m: { tip: "traseu", fel: "curba", orientare: "orizontala" }, legenda: "linie curbă" },
      },
      {
        titlu: "2. Deschisă sau închisă",
        text: ["O linie **închisă** se termină unde a început: înconjoară o parte din foaie (are interior). O linie **deschisă** are două capete."],
        vizual: { m: { tip: "traseu", fel: "curba", inchisa: true }, legenda: "linie curbă închisă" },
      },
      {
        titlu: "3. Orizontal, vertical, oblic",
        text: ["Orizontal = culcat (ca orizontul). Vertical = în picioare (ca un copac). Oblic = înclinat (ca un tobogan)."],
      },
    ],
    exemple: [
      { enunt: "Ce fel de linie are o scară văzută din lateral?", pasi: ["Bucăți drepte cu colțuri."], raspuns: "frântă" },
      { enunt: "Cum este așezat un stâlp?", pasi: ["Stă drept, în sus."], raspuns: "vertical" },
    ],
    deRetinut: ["Dreaptă, curbă, frântă.", "Închisă = fără capete.", "Orizontal, vertical, oblic."],
    greseli: [{ greseala: "Numește „curbă” o linie frântă.", sfat: "Căutați colțurile: dacă are colțuri, e frântă." }],
    jocAcasa: [{ titlu: "Vânătoarea de linii", materiale: "—", cum: "În casă și pe stradă, copilul caută linii drepte, curbe și frânte și le desenează în caiet." }],
    profesori: {
      cumPredam: [
        "**Concret:** sfoară întinsă, sfoară îndoită, bețișoare legate cu plastilină.",
        "**Desen:** trasare cu rigla și cu mâna liberă; colorarea interiorului liniilor închise.",
        "**Simbol:** denumirile scrise lângă desene.",
        "Extindere (Nivel 2) față de programa clasei I; pregătește punctul, segmentul și dreapta din clasa a II-a.",
      ],
      intrebari: ["Are colțuri?", "Poți colora interiorul? Atunci e închisă."],
      verificare: ["Copilul desenează câte o linie din fiecare fel."],
      diferentiere: ["**Sprijin:** doar dreaptă/curbă.", "**Extindere:** linii frânte închise = poligoane (triunghi, pătrat)."],
      materiale: MAT_GEO,
    },
  },
  {
    lectie: "c1-l40",
    rezumat: "Recunoaștem figurile plane: **pătratul**, **dreptunghiul**, **triunghiul** și **cercul**.",
    obiective: ["să recunoști și să numești figurile plane", "să numeri laturile și colțurile", "să găsești figuri în obiectele din jur"],
    descopera: {
      text: ["Fereastra are formă de dreptunghi, felia de pizza de triunghi, roata de cerc, tabla de șah de pătrat."],
      vizual: { m: { tip: "figura", forma: "triunghi", rotatie: 0, culoare: "#e07a1f" }, legenda: "triunghiul are 3 laturi și 3 colțuri" },
    },
    sectiuni: [
      {
        titlu: "1. Laturi și colțuri",
        text: ["**Triunghiul:** 3 laturi, 3 colțuri. **Pătratul:** 4 laturi egale, 4 colțuri drepte. **Dreptunghiul:** 4 laturi (două lungi, două scurte), 4 colțuri drepte. **Cercul:** o linie curbă închisă, fără colțuri."],
        regula: "Numărăm laturile și colțurile ca să recunoaștem figura.",
      },
      {
        titlu: "2. Figura întoarsă rămâne aceeași",
        text: ["Un pătrat rotit rămâne pătrat. Nu contează cum îl așezăm, ci câte laturi are și cum sunt."],
        vizual: { m: { tip: "figura", forma: "patrat", rotatie: 45, culoare: "#2f6fd1" }, legenda: "pătrat rotit" },
      },
    ],
    exemple: [
      { enunt: "Câte laturi are un dreptunghi?", pasi: ["Două lungi și două scurte."], raspuns: "4" },
      { enunt: "Ce figură are o monedă?", pasi: ["Linie curbă închisă, fără colțuri."], raspuns: "cerc" },
    ],
    deRetinut: ["Triunghi: 3 laturi.", "Pătrat: 4 laturi egale.", "Dreptunghi: 2 lungi, 2 scurte.", "Cerc: fără colțuri."],
    greseli: [{ greseala: "Spune că un pătrat rotit este „romb” sau altă figură.", sfat: "Rotiți forma de carton înapoi: e același pătrat." }],
    jocAcasa: [{ titlu: "Detectivul formelor", materiale: "—", cum: "Copilul găsește în casă 3 obiecte pentru fiecare figură și le notează." }],
    profesori: {
      cumPredam: [
        "**Concret:** forme decupate, pipăite cu ochii închiși; construcții din bețișoare.",
        "**Desen:** conturarea obiectelor, trasare pe rețea.",
        "**Simbol:** denumiri și număr de laturi/colțuri.",
      ],
      intrebari: ["Prin ce se deosebește pătratul de dreptunghi?", "De ce cercul nu are colțuri?"],
      verificare: ["Copilul sortează 12 forme amestecate."],
      diferentiere: ["**Sprijin:** forme mari, așezate „normal”.", "**Extindere:** numără triunghiurile dintr-un desen compus."],
      materiale: MAT_GEO,
    },
  },
  {
    lectie: "c1-l41",
    rezumat: "Corpurile au volum (le putem ține în mână): **cubul**, **sfera**, **cilindrul** și **conul**.",
    obiective: ["să recunoști corpurile geometrice", "să le găsești în obiecte", "să spui care se rostogolesc și care nu"],
    descopera: {
      text: ["Zarul este un cub. Mingea este o sferă. Conserva este un cilindru. Cornetul de înghețată este un con."],
      vizual: { m: { tip: "corp", corp: "cilindru", culoare: "#2a9d8f" }, legenda: "cilindrul: ca o conservă" },
    },
    sectiuni: [
      {
        titlu: "1. Corpuri și fețe",
        text: ["**Cubul** are 6 fețe pătrate. **Sfera** este rotundă peste tot. **Cilindrul** are două fețe cerc și o parte rotunjită. **Conul** are o față cerc și un vârf."],
        regula: "Figura e desenată pe foaie; corpul îl putem ține în mână.",
      },
      {
        titlu: "2. Se rostogolește?",
        text: ["Sfera se rostogolește în orice direcție. Cilindrul și conul se rostogolesc pe partea rotunjită. Cubul alunecă, dar nu se rostogolește."],
      },
    ],
    exemple: [
      { enunt: "Ce corp este o portocală?", pasi: ["Rotundă peste tot."], raspuns: "sferă" },
      { enunt: "Câte fețe are un cub?", pasi: ["Sus, jos, față, spate, stânga, dreapta."], raspuns: "6" },
    ],
    deRetinut: ["Cub, sferă, cilindru, con.", "Cubul are 6 fețe pătrate."],
    greseli: [{ greseala: "Numește cubul „pătrat” și sfera „cerc”.", sfat: "Puneți în mână obiectul real: are grosime, deci e corp, nu figură." }],
    jocAcasa: [{ titlu: "Turnul", materiale: "cutii, conserve, mingi", cum: "Construiți turnuri: care corpuri pot sta la bază? Care pot sta doar sus?" }],
    profesori: {
      cumPredam: [
        "**Concret:** colecția de obiecte reale sortate pe corpuri.",
        "**Desen:** amprentele fețelor (cubul lasă pătrat, cilindrul lasă cerc).",
        "**Simbol:** denumiri și proprietăți (fețe, vârf, se rostogolește).",
      ],
      intrebari: ["Ce urmă lasă un cilindru în nisip?", "De ce nu se rostogolește cubul?"],
      verificare: ["Copilul asociază 8 obiecte cu corpul potrivit."],
      diferentiere: ["**Sprijin:** obiecte reale.", "**Extindere:** cuboidul (cutia de pantofi): fețe dreptunghiulare."],
      materiale: MAT_GEO,
    },
  },
];
