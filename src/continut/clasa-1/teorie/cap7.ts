import type { LectieTeorie } from "@/domeniu/teorie";

const MAT_MAS = ["riglă, bandă de croitorie", "agrafe, creioane (unități nonstandard)", "pahare, sticle de 1 l", "cântar de bucătărie", "ceas de carton cu ace mobile", "calendarul clasei", "bani de jucărie"];

/** Cap. 7 · Măsurări: lungime, capacitate, masă, timp, bani */
export const CAP7: LectieTeorie[] = [
  {
    lectie: "c1-l42",
    rezumat: "Măsurăm lungimea cu palma, pasul sau creionul (unități nonstandard), apoi cu **centimetrul** și **metrul**.",
    obiective: ["să măsori cu unități alese de tine", "să citești lungimea pe riglă în centimetri", "să compari lungimi"],
    descopera: {
      text: ["Măsurăm banca cu palma: 7 palme. Colegul măsoară: 6 palme. De ce diferă? Palmele noastre nu sunt la fel de mari! De aceea folosim o unitate pe care o au toți la fel: centimetrul."],
      vizual: { m: { tip: "rigla", start: 0, lungime: 8, unitate: "cm", obiect: "✏️" }, legenda: "creionul are 8 cm" },
    },
    sectiuni: [
      {
        titlu: "1. Unități nonstandard",
        text: ["Putem măsura cu palma, pasul, agrafa sau creionul. Numărăm de câte ori încape unitatea, fără goluri și fără suprapuneri."],
      },
      {
        titlu: "2. Rigla și centimetrul",
        text: ["Punem capătul obiectului la **0** pe riglă și citim unde se termină. Obiectele lungi le măsurăm în **metri**: 1 m = 100 cm."],
        pasi: ["Așază obiectul lângă riglă.", "Capătul lui stă la 0.", "Citește numărul de la celălalt capăt."],
        regula: "Începem de la 0, nu de la 1.",
      },
    ],
    exemple: [
      { enunt: "O carte începe la 0 și se termină la 20 pe riglă. Cât de lungă este?", pasi: ["Citim capătul: 20."], raspuns: "20 cm" },
      { enunt: "O panglică are 12 cm, alta 9 cm. Cu cât e mai lungă prima?", pasi: ["12 − 9 = 3"], raspuns: "cu 3 cm" },
    ],
    deRetinut: ["Unitatea trebuie să fie aceeași pentru toți.", "Măsurăm de la 0.", "1 m = 100 cm."],
    greseli: [{ greseala: "Pune obiectul la 1 pe riglă și citește un centimetru în plus.", sfat: "Marcați cu roșu linia lui 0 pe rigla copilului." }],
    jocAcasa: [{ titlu: "Cât de lung?", materiale: "riglă, obiecte mici", cum: "Copilul estimează întâi lungimea, apoi măsoară și vede cât de aproape a fost." }],
    profesori: {
      cumPredam: [
        "**Concret:** măsurare cu palma, pasul, agrafe; discutați de ce rezultatele diferă.",
        "**Desen:** riglă desenată, obiecte așezate de la 0.",
        "**Simbol:** scrierea cu unitatea: 8 cm.",
      ],
      intrebari: ["De ce avem nevoie de centimetru?", "Ce măsori în metri, ce în centimetri?"],
      verificare: ["Copilul măsoară 4 obiecte și le ordonează după lungime."],
      diferentiere: ["**Sprijin:** doar unități nonstandard.", "**Extindere:** estimare înainte de măsurare."],
      materiale: MAT_MAS,
    },
  },
  {
    lectie: "c1-l43",
    rezumat: "**Capacitatea** arată cât lichid încape într-un vas. O măsurăm cu paharul sau în **litri** (l).",
    obiective: ["să compari capacitatea a două vase", "să măsori cu paharul", "să cunoști litrul"],
    descopera: {
      text: ["Umplem o carafă cu apă, pahar cu pahar: încap 5 pahare. Într-o sticlă mare încap 8 pahare. Sticla are capacitatea mai mare."],
      vizual: { m: { tip: "recipient", valoare: 3, max: 5, pas: 1, unitate: "l" }, legenda: "în vas sunt 3 l" },
    },
    sectiuni: [
      {
        titlu: "1. Cu paharul",
        text: ["Numărăm câte pahare pline încap în vas. Paharele trebuie să fie la fel și pline de fiecare dată."],
      },
      {
        titlu: "2. Litrul",
        text: ["Sticla de apă de un litru este unitatea de măsură pentru lichide. Scriem: 1 l."],
        regula: "Lichidele se măsoară în litri.",
      },
    ],
    exemple: [
      { enunt: "Într-o găleată sunt 6 l de apă. Mai turnăm 3 l. Câți litri sunt?", pasi: ["6 + 3 = 9"], raspuns: "9 l" },
      { enunt: "Un vas înalt și subțire și unul scund și lat: care are capacitatea mai mare?", pasi: ["Nu ghicim după înălțime: turnăm apa dintr-unul în altul."], raspuns: "se verifică prin turnare" },
    ],
    deRetinut: ["Capacitatea: cât încape.", "Măsurăm în litri (l)."],
    greseli: [{ greseala: "Crede că vasul cel mai înalt are mereu capacitatea cea mai mare.", sfat: "Faceți experimentul turnării la clasă." }],
    jocAcasa: [{ titlu: "Laboratorul de apă", materiale: "pahare, sticle, oale", cum: "Copilul măsoară cu un pahar câtă apă încape în 3 vase și le ordonează." }],
    profesori: {
      cumPredam: [
        "**Concret:** turnare cu apă sau orez, pahar cu pahar.",
        "**Desen:** vase gradate desenate.",
        "**Simbol:** 3 l; calcule cu litri.",
      ],
      intrebari: ["Ce vas are capacitatea mai mare?", "Cum verifici?"],
      verificare: ["Copilul ordonează 3 vase după capacitate, prin măsurare."],
      diferentiere: ["**Sprijin:** doar comparare.", "**Extindere:** „Câte pahare de ½ l umplu o sticlă de 1 l?”."],
      materiale: MAT_MAS,
    },
  },
  {
    lectie: "c1-l44",
    rezumat: "**Masa** arată cât de greu este un obiect. Comparăm cu balanța și măsurăm în **kilograme** (kg).",
    obiective: ["să compari masa a două obiecte", "să citești un cântar simplu", "să cunoști kilogramul"],
    descopera: {
      text: ["Ținem în mâini un măr și un pepene: pepenele trage mai tare în jos. Este **mai greu**. Pe balanță, talerul cu pepenele coboară."],
      vizual: { m: { tip: "cantar", valoare: 3, max: 10, pas: 1, unitate: "kg", obiect: "🍉" }, legenda: "pepenele are 3 kg" },
    },
    sectiuni: [
      {
        titlu: "1. Mai greu, mai ușor",
        text: ["Pe balanță, talerul mai greu coboară. Când talerele stau drept, obiectele au aceeași masă."],
      },
      {
        titlu: "2. Kilogramul",
        text: ["Un pachet de făină are de obicei 1 kg. Citim cântarul unde se oprește acul."],
        regula: "Masa se măsoară în kilograme (kg).",
      },
    ],
    exemple: [
      { enunt: "Un sac de cartofi are 5 kg, altul 3 kg. Câte kilograme au împreună?", pasi: ["5 + 3 = 8"], raspuns: "8 kg" },
    ],
    deRetinut: ["Talerul mai greu coboară.", "Masa: în kilograme (kg)."],
    greseli: [{ greseala: "Crede că obiectul mai mare este mereu mai greu.", sfat: "Comparați un balon mare cu o minge mică de fier (sau o piatră)." }],
    jocAcasa: [{ titlu: "La cumpărături", materiale: "cântarul din bucătărie", cum: "Copilul cântărește fructe și legume și spune care e mai greu." }],
    profesori: {
      cumPredam: [
        "**Concret:** cântărire „din mână”, apoi pe balanță.",
        "**Desen:** balanțe desenate, cadrane de cântar.",
        "**Simbol:** kg și calcule simple.",
        "Extindere (Nivel 2) la clasa I: kilogramul apare frecvent în clasa a II-a.",
      ],
      intrebari: ["Ce e mai greu: 1 kg de pene sau 1 kg de fier?", "Cum arată balanța în echilibru?"],
      verificare: ["Copilul ordonează 3 obiecte după masă, cu balanța."],
      diferentiere: ["**Sprijin:** doar mai greu/mai ușor.", "**Extindere:** citirea cântarului cu gradații din 2 în 2."],
      materiale: MAT_MAS,
    },
  },
  {
    lectie: "c1-l45",
    rezumat: "Timpul se măsoară în **zile**, **săptămâni**, **luni** și **ani**. O săptămână are 7 zile, un an are 12 luni și 4 anotimpuri.",
    obiective: ["să știi zilele săptămânii în ordine", "să știi lunile anului și anotimpurile", "să folosești calendarul"],
    descopera: {
      text: ["Azi e luni. Mâine va fi marți, iar ieri a fost duminică. După duminică începe o săptămână nouă."],
      vizual: { m: { tip: "calendar", elemente: ["luni", "marți", "miercuri", "joi", "vineri", "sâmbătă", "duminică"], evidentiat: 0 }, legenda: "săptămâna are 7 zile" },
    },
    sectiuni: [
      {
        titlu: "1. Ziua și săptămâna",
        text: ["Ziua are dimineață, prânz, seară și noapte. Săptămâna are 7 zile: luni, marți, miercuri, joi, vineri, sâmbătă, duminică."],
        regula: "7 zile = 1 săptămână.",
      },
      {
        titlu: "2. Lunile și anotimpurile",
        text: ["Anul are 12 luni: ianuarie, februarie, martie, aprilie, mai, iunie, iulie, august, septembrie, octombrie, noiembrie, decembrie. Anotimpurile sunt primăvara, vara, toamna și iarna; fiecare durează cam 3 luni."],
      },
    ],
    exemple: [
      { enunt: "Ce zi vine după joi?", pasi: ["Ordinea: …, joi, vineri, …"], raspuns: "vineri" },
      { enunt: "În ce anotimp este decembrie?", pasi: ["Decembrie, ianuarie, februarie: iarna."], raspuns: "iarna" },
    ],
    deRetinut: ["7 zile într-o săptămână.", "12 luni într-un an.", "4 anotimpuri."],
    greseli: [{ greseala: "Pune duminica la începutul săptămânii.", sfat: "În România săptămâna începe luni; verificați pe calendarul clasei." }],
    jocAcasa: [{ titlu: "Calendarul familiei", materiale: "un calendar", cum: "Copilul marchează zilele de naștere ale familiei și spune în ce lună și anotimp sunt." }],
    profesori: {
      cumPredam: [
        "**Concret:** calendarul clasei, ritualul de dimineață (ziua, data, vremea).",
        "**Desen:** roata anotimpurilor; fâșia săptămânii.",
        "**Simbol:** citirea datei din calendar.",
      ],
      intrebari: ["Ce zi a fost ieri?", "Ce lună vine după martie?", "Câte zile de școală are o săptămână?"],
      verificare: ["Copilul spune în ordine zilele și lunile și găsește o dată în calendar."],
      diferentiere: ["**Sprijin:** cântece cu zilele săptămânii.", "**Extindere:** „Ce zi va fi peste 3 zile?”."],
      materiale: MAT_MAS,
    },
  },
  {
    lectie: "c1-l46",
    rezumat: "Citim **ora fixă** pe ceas (limba mică arată ora, limba mare stă la 12) și **jumătatea de oră** (limba mare la 6).",
    obiective: ["să citești ora fixă", "să citești jumătatea de oră", "să legi orele de activitățile zilei"],
    descopera: {
      text: ["La ora 8 începe școala. Pe ceas, limba mare stă sus, la 12, iar limba mică arată spre 8."],
      vizual: { m: { tip: "ceas", ore: 8, minute: 0 }, legenda: "ora 8 fix" },
    },
    sectiuni: [
      {
        titlu: "1. Limbile ceasului",
        text: ["**Limba mică** (scurtă) arată ora. **Limba mare** (lungă) arată minutele. La ora fixă, limba mare stă la 12."],
        regula: "Limba mare la 12 → ora fixă.",
      },
      {
        titlu: "2. Jumătatea de oră",
        text: ["Când limba mare a făcut jumătate de cerc și stă la 6, a trecut o jumătate de oră: spunem „și jumătate”. Limba mică stă între două numere."],
        vizual: { m: { tip: "ceas", ore: 3, minute: 30 }, legenda: "trei și jumătate" },
      },
    ],
    exemple: [
      { enunt: "Limba mică la 5, limba mare la 12. Cât e ceasul?", pasi: ["Limba mare la 12: oră fixă."], raspuns: "ora 5" },
      { enunt: "Limba mare la 6, limba mică între 9 și 10. Cât e ceasul?", pasi: ["Jumătate de oră după 9."], raspuns: "9 și jumătate" },
    ],
    deRetinut: ["Limba mică: ora; limba mare: minutele.", "La 12: fix; la 6: și jumătate."],
    greseli: [{ greseala: "Citește ora după limba mare.", sfat: "Colorați limba mică în roșu pe ceasul de carton: „roșul spune ora”." }],
    jocAcasa: [{ titlu: "Programul zilei", materiale: "ceas de perete", cum: "La momente fixe (masa, culcarea), copilul citește ora și o scrie într-un tabel." }],
    profesori: {
      cumPredam: [
        "**Concret:** ceas de carton cu ace mobile, fiecare copil cu ceasul lui.",
        "**Desen:** cadrane cu ace de desenat.",
        "**Simbol:** scrierea orei (ora 8, 8 și jumătate).",
      ],
      intrebari: ["Unde stă limba mare la ora fixă?", "Între ce numere e limba mică la 4 și jumătate?"],
      verificare: ["Copilul citește și potrivește acele pentru 6 ore date."],
      diferentiere: ["**Sprijin:** doar ore fixe.", "**Extindere:** sfertul de oră."],
      materiale: MAT_MAS,
    },
  },
  {
    lectie: "c1-l47",
    rezumat: "Moneda României este **leul**. Avem monede și bancnote; 1 leu = 100 de bani.",
    obiective: ["să recunoști monedele și bancnotele", "să calculezi o sumă de bani", "să plătești exact un preț"],
    descopera: {
      text: ["La chioșc, o apă costă 3 lei. Plătim cu trei bancnote de 1 leu sau cu o bancnotă de 5 lei (și primim rest). În portofel avem bancnote de 1, 5, 10, 50, 100 de lei și monede de bani."],
      vizual: { m: { tip: "bani", piese: [1000, 500, 100, 100] }, legenda: "10 lei + 5 lei + 1 leu + 1 leu = 17 lei" },
    },
    sectiuni: [
      {
        titlu: "1. Lei și bani",
        text: ["Bancnotele au valori de 1, 5, 10, 50, 100 de lei. Monedele sunt de 1, 5, 10, 50 de bani. 100 de bani fac 1 leu."],
        regula: "1 leu = 100 de bani.",
      },
      {
        titlu: "2. Numărăm banii",
        text: ["Începem cu bancnotele mari, apoi adunăm pe cele mici: 10 + 5 + 1 + 1 = 17 lei."],
        pasi: ["Sortează bancnotele după valoare.", "Pornește de la cea mai mare.", "Numără mai departe."],
      },
    ],
    exemple: [
      { enunt: "Ai 2 bancnote de 10 lei și una de 5 lei. Câți lei ai?", pasi: ["10 + 10 = 20", "20 + 5 = 25"], raspuns: "25 de lei" },
      { enunt: "Cum plătești exact 16 lei?", pasi: ["10 + 5 + 1 = 16"], raspuns: "10 lei, 5 lei și 1 leu" },
    ],
    deRetinut: ["Leul are monede (bani) și bancnote.", "Numărăm de la bancnota cea mai mare."],
    greseli: [{ greseala: "Numără bancnotele, nu valorile (3 bancnote = 3 lei).", sfat: "Citiți cu voce tare valoarea scrisă pe fiecare bancnotă." }],
    jocAcasa: [{ titlu: "Magazinul", materiale: "bani de jucărie, etichete cu prețuri", cum: "Copilul e vânzător sau cumpărător; plătește exact și verifică suma." }],
    profesori: {
      cumPredam: [
        "**Concret:** bani de jucărie (sau reali, sub supraveghere), magazinul clasei.",
        "**Desen:** bancnote desenate, de colorat după valoare.",
        "**Simbol:** sume scrise cu „lei”.",
      ],
      intrebari: ["Cu ce bancnote plătești 15 lei?", "Ce e mai mult: 3 bancnote de 1 leu sau una de 5 lei?"],
      verificare: ["Copilul numără 3 sume și plătește exact 2 prețuri."],
      diferentiere: ["**Sprijin:** doar bancnote de 1 și 5 lei.", "**Extindere:** restul primit (are 20 de lei, cumpără de 13)."],
      materiale: MAT_MAS,
    },
  },
];
