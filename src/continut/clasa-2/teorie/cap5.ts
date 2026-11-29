import type { LectieTeorie } from "@/domeniu/teorie";

/** brad simetric pe o rețea 6 × 4, axa verticală la mijloc */
const BRAD = [2, 3, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 20, 21];

/** Cap. 5 · Elemente intuitive de geometrie */
export const CAP5: LectieTeorie[] = [
  {
    lectie: "c2-l33",
    rezumat: "Cunoaștem punctul, linia dreaptă, linia curbă, segmentul și semidreapta.",
    obiective: ["să desenezi și să numești un punct", "să deosebești linia dreaptă de linia curbă și frântă", "să recunoști segmentul și semidreapta"],
    descopera: {
      text: ["Când apeși vârful creionului pe foaie, lași un **punct**. Dacă tragi creionul pe lângă riglă, desenezi o **linie dreaptă**. Dacă mâna se plimbă liber, desenezi o **linie curbă**."],
      vizual: { m: { tip: "linie", fel: "segment", rotatie: 0 }, legenda: "segmentul AB: o linie dreaptă cu două capete" },
    },
    sectiuni: [
      { titlu: "1. Punctul", text: ["Punctul se notează cu o literă mare: punctul A, punctul B. Nu are lungime."] },
      { titlu: "2. Linii", text: ["**Linia dreaptă** se trasează cu rigla. **Linia curbă** nu are porțiuni drepte. **Linia frântă** e formată din mai multe segmente lipite, ca un zigzag."] },
      {
        titlu: "3. Segmentul și semidreapta",
        text: ["**Segmentul** are două capete (AB). Îl putem măsura cu rigla.", "**Semidreapta** are un singur capăt (o „origine”) și merge la nesfârșit într-o parte."],
        vizual: { m: { tip: "linie", fel: "semidreapta", rotatie: 0 } },
        regula: "Segmentul are 2 capete, semidreapta are 1 capăt, dreapta nu are capete.",
      },
    ],
    exemple: [{ enunt: "Câte segmente vezi într-un triunghi?", pasi: ["Fiecare latură este un segment."], raspuns: "3 segmente" }],
    deRetinut: ["Punct → literă mare.", "Segment: 2 capete; semidreaptă: 1 capăt."],
    greseli: [{ greseala: "Trage linia dreaptă fără riglă.", sfat: "Linia dreaptă se trasează mereu cu rigla." }],
    jocAcasa: [{ titlu: "Vânătoarea de linii", materiale: "nimic", cum: "Căutați prin casă linii drepte (marginea mesei), curbe (o cană) și frânte (scara)." }],
    profesori: {
      cumPredam: ["Pornim de la obiecte și mișcare (sfoară întinsă / sfoară lăsată liber), apoi desen cu rigla, apoi denumiri și notații.", "Jocul „Eu spun, tu desenezi” fixează vocabularul."],
      intrebari: ["Câte capete are un segment?", "Poți măsura o semidreaptă? De ce?"],
      verificare: ["Desenează la cerere: un punct, un segment AB, o linie curbă."],
      diferentiere: ["**Sprijin:** trasare pe puncte date.", "**Extindere:** „Câte segmente poți trasa între 4 puncte?”"],
      materiale: ["riglă", "sfoară", "geoplan cu elastice"],
    },
  },
  {
    lectie: "c2-l34",
    rezumat: "Recunoaștem figurile plane: triunghiul, pătratul, dreptunghiul și cercul, după laturi și colțuri.",
    obiective: ["să recunoști și să numești figurile plane", "să numeri laturile și colțurile (vârfurile)", "să deosebești pătratul de dreptunghi"],
    descopera: {
      text: ["Privește în jur: fereastra e un dreptunghi, ceasul de perete e un cerc, felia de pizza seamănă cu un triunghi. Figurile plane sunt „plate”, le putem desena pe foaie."],
      vizual: { m: { tip: "figura", forma: "dreptunghi", rotatie: 0, culoare: "#2f6fd1" } },
    },
    sectiuni: [
      { titlu: "1. Triunghiul", text: ["Are **3 laturi** și **3 colțuri** (vârfuri)."], vizual: { m: { tip: "figura", forma: "triunghi", rotatie: 0, culoare: "#e0483e" } } },
      { titlu: "2. Pătratul și dreptunghiul", text: ["Amândouă au 4 laturi și 4 colțuri drepte. La **pătrat** toate laturile sunt egale. La **dreptunghi**, laturile opuse sunt egale două câte două."], regula: "Orice pătrat este un dreptunghi special, cu toate laturile egale." },
      { titlu: "3. Cercul", text: ["Cercul nu are laturi și nici colțuri. Îl desenăm cu un obiect rotund sau cu compasul."], vizual: { m: { tip: "figura", forma: "cerc", rotatie: 0, culoare: "#2e9e5b" } } },
    ],
    exemple: [{ enunt: "O figură are 4 laturi egale și 4 colțuri drepte. Ce figură este?", pasi: ["4 laturi egale → pătrat."], raspuns: "pătratul" }],
    deRetinut: ["triunghi: 3 laturi; pătrat și dreptunghi: 4 laturi; cerc: nicio latură."],
    greseli: [{ greseala: "Numește un pătrat rotit „romb” sau „altă figură”.", sfat: "Rotiți figura din carton: rămâne același pătrat." }],
    jocAcasa: [{ titlu: "Figurile din casă", materiale: "o listă", cum: "Găsiți 3 obiecte pentru fiecare figură și desenați-le." }],
    profesori: {
      cumPredam: ["Sortăm figuri decupate după numărul de laturi; le rotim ca să vedem că forma nu depinde de poziție.", "Desenăm figuri pe hârtie cu pătrățele și pe geoplan."],
      intrebari: ["Prin ce se deosebește pătratul de dreptunghi?", "Câte colțuri are un triunghi?"],
      verificare: ["Numără figurile dintr-un desen compus (câte triunghiuri, câte pătrate)."],
      diferentiere: ["**Sprijin:** figuri decupate de pipăit.", "**Extindere:** figuri ascunse într-un desen compus."],
      materiale: ["figuri decupate", "geoplan", "hârtie cu pătrățele"],
    },
  },
  {
    lectie: "c2-l35",
    rezumat: "Cunoaștem corpurile geometrice: cubul, cuboidul, sfera, cilindrul și conul.",
    obiective: ["să recunoști corpurile geometrice în obiecte din jur", "să deosebești figurile plane de corpuri", "să numeri fețele unui cub"],
    descopera: {
      text: ["Zarul, mingea, cutia de suc, cornetul de înghețată: le poți ține în mână, au grosime. Acestea sunt **corpuri geometrice**."],
      vizual: { m: { tip: "corp", corp: "cub", culoare: "#e07a1f" }, legenda: "cubul: 6 fețe pătrate" },
    },
    sectiuni: [
      { titlu: "1. Cubul și cuboidul", text: ["**Cubul** (zarul) are 6 fețe, toate pătrate egale. **Cuboidul** (cutia de pantofi) are 6 fețe dreptunghiulare."] },
      { titlu: "2. Corpuri rotunde", text: ["**Sfera** (mingea) se rostogolește în orice direcție. **Cilindrul** (cutia de conserve) are două fețe cercuri. **Conul** (cornetul) are o față cerc și un vârf."], vizual: { m: { tip: "corp", corp: "cilindru", culoare: "#2f6fd1" } } },
    ],
    exemple: [{ enunt: "Ce corp geometric este o minge?", pasi: ["Este rotundă peste tot."], raspuns: "sfera" }],
    deRetinut: ["Figurile sunt plate (pe foaie); corpurile au grosime (le ținem în mână).", "Cubul are 6 fețe pătrate."],
    greseli: [{ greseala: "Confundă cercul cu sfera.", sfat: "Cercul se desenează, sfera se ține în mână." }],
    jocAcasa: [{ titlu: "Săculețul misterios", materiale: "o pungă cu obiecte", cum: "Copilul pipăie un obiect fără să-l vadă și spune ce corp geometric este." }],
    profesori: {
      cumPredam: ["Lucrăm cu obiecte reale și corpuri din lemn: pipăim, rostogolim, stivuim.", "Amprentăm fețele corpurilor în plastilină: descoperim figurile plane de pe corpuri."],
      intrebari: ["Ce corpuri se rostogolesc? Care se pot stivui?", "Ce figură vezi pe fața unui cub?"],
      verificare: ["Asociază 6 obiecte cu corpurile lor."],
      diferentiere: ["**Sprijin:** obiecte reale.", "**Extindere:** desfășurarea cubului din carton."],
      materiale: ["corpuri geometrice din lemn sau plastic", "plastilină", "cutii"],
    },
  },
  {
    lectie: "c2-l36",
    rezumat: "Un punct poate fi în interiorul unei figuri, în exteriorul ei sau chiar pe figură (pe contur).",
    obiective: ["să recunoști interiorul, exteriorul și conturul unei figuri", "să desenezi puncte în interior și în exterior"],
    descopera: { text: ["Desenează un cerc mare pe asfalt: e „casa”. Cine stă înăuntru e în **interior**, cine stă afară e în **exterior**, iar cine calcă pe linie e **pe figură**."] },
    sectiuni: [
      { titlu: "1. Interior și exterior", text: ["Conturul (marginea) desparte interiorul de exterior. Un punct este fie înăuntru, fie afară, fie chiar pe contur."], vizual: { m: { tip: "figura", forma: "patrat", rotatie: 0, culoare: "#6a59a7" } }, regula: "Ca să ajungi din interior în exterior, trebuie să treci peste contur." },
    ],
    exemple: [{ enunt: "Un punct este pe latura unui pătrat. Este în interior?", pasi: ["Latura face parte din contur."], raspuns: "Nu: este pe figură (pe contur)." }],
    deRetinut: ["interior – exterior – pe figură (contur)."],
    greseli: [{ greseala: "Consideră punctele de pe contur ca fiind în interior.", sfat: "Colorați interiorul cu o culoare și conturul cu alta." }],
    jocAcasa: [{ titlu: "Înăuntru sau afară?", materiale: "o sfoară pusă în cerc pe podea", cum: "Părintele spune „interior”, „exterior”, „pe contur”, iar copilul sare în locul potrivit." }],
    profesori: {
      cumPredam: ["Lecția începe în mișcare (cerc desenat pe jos), apoi pe foaie: colorăm interiorul, încercuim punctele din exterior."],
      intrebari: ["Unde e punctul? Cum ai ajunge afară?"],
      verificare: ["Colorează punctele interioare dintr-un desen dat."],
      diferentiere: ["**Sprijin:** figuri mari, colorate.", "**Extindere:** labirinturi simple."],
      materiale: ["sfoară", "cretă", "fișe cu figuri"],
    },
  },
  {
    lectie: "c2-l37",
    rezumat: "O figură este simetrică dacă, pliată pe o linie (axa de simetrie), cele două jumătăți se suprapun exact.",
    obiective: ["să recunoști figurile simetrice", "să desenezi jumătatea simetrică a unei figuri pe rețea"],
    descopera: {
      text: ["Pune o pată de vopsea pe o foaie și pliaz-o în două. Când o deschizi, cele două părți sunt ca în oglindă: ai creat un fluture simetric!"],
      vizual: { m: { tip: "simetrie", latime: 6, inaltime: 4, celule: BRAD, axa: "verticala", interactiv: false }, legenda: "bradul este simetric față de linia roșie" },
    },
    sectiuni: [
      { titlu: "1. Axa de simetrie", text: ["Linia pe care pliem se numește **axă de simetrie**. Fiecare pătrățel dintr-o parte are „perechea” lui la aceeași distanță de axă, în partea cealaltă."], regula: "Simetric = ca în oglindă." },
      { titlu: "2. Desenăm pe rețea", text: ["Numărăm pătrățelele de la axă până la desen și desenăm la fel de departe în partea cealaltă."], pasi: ["Alege un pătrățel colorat.", "Numără câte pătrățele îl despart de axă.", "Colorează în partea cealaltă la aceeași distanță.", "Repetă pentru toate pătrățelele."] },
    ],
    exemple: [{ enunt: "Litera A este simetrică?", pasi: ["Pliem pe verticală, prin vârf: părțile se suprapun."], raspuns: "Da, are o axă verticală." }],
    deRetinut: ["Axa de simetrie împarte figura în două părți „în oglindă”."],
    greseli: [{ greseala: "Copiază desenul în aceeași direcție, nu în oglindă.", sfat: "Folosiți o oglindă mică pusă pe axă." }],
    jocAcasa: [{ titlu: "Fluturii din vopsea", materiale: "acuarele, foi", cum: "Faceți pete de culoare pe jumătate de foaie și pliați. Căutați axa de simetrie." }],
    profesori: {
      cumPredam: ["Concret: pliere, oglindă, decupare (inimioare, brăduți). Desen: rețea cu axă. Copiii verifică singuri cu oglinda.", "Căutăm simetria în litere, frunze, steaguri."],
      intrebari: ["Unde pui oglinda?", "La câte pătrățele de axă e pătrățelul?"],
      verificare: ["Completează jumătatea simetrică a unui desen pe rețea."],
      diferentiere: ["**Sprijin:** desene simple, axă verticală.", "**Extindere:** axă orizontală; figuri cu două axe."],
      materiale: ["oglinzi mici", "hârtie cu pătrățele", "foarfecă"],
    },
  },
  {
    lectie: "c2-l38",
    rezumat: "Perimetrul este lungimea drumului din jurul unei figuri: adunăm lungimile tuturor laturilor (Nivel 2).",
    obiective: ["să înțelegi perimetrul ca „drumul de jur împrejur”", "să calculezi perimetrul adunând laturile"],
    descopera: {
      text: ["O furnică pleacă dintr-un colț al unui dreptunghi și merge pe margine până se întoarce. Laturile au 5 cm, 3 cm, 5 cm și 3 cm. Furnica a mers 5 + 3 + 5 + 3 = 16 cm. Acesta este perimetrul."],
      vizual: { m: { tip: "grila", latime: 5, inaltime: 3, celule: [], laturi: { L: 5, l: 3 } } },
    },
    sectiuni: [
      { titlu: "1. Adunăm laturile", text: ["Perimetrul unui triunghi cu laturile 4 cm, 5 cm și 6 cm este 4 + 5 + 6 = 15 cm."], regula: "Perimetrul = suma lungimilor tuturor laturilor." },
      { titlu: "2. Pătratul", text: ["Pătratul are 4 laturi egale: dacă latura are 6 cm, perimetrul este 6 + 6 + 6 + 6 = 24 cm, adică 4 × 6 = 24."] },
    ],
    exemple: [{ enunt: "Un dreptunghi are lungimea 8 cm și lățimea 2 cm. Află perimetrul.", pasi: ["8 + 2 + 8 + 2 = 20"], raspuns: "20 cm" }],
    deRetinut: ["Perimetrul se măsoară în unități de lungime (cm, m)."],
    greseli: [{ greseala: "Adună doar două laturi la dreptunghi.", sfat: "Marcați cu degetul fiecare latură parcursă." }],
    jocAcasa: [{ titlu: "Măsurăm masa", materiale: "riglă sau metru de croitorie", cum: "Măsurați laturile unei cărți sau ale mesei și calculați perimetrul." }],
    profesori: {
      cumPredam: ["Lecție de **Nivel 2** (de confirmat cu programa): o puteți face cu grupele avansate.", "Concret: sfoară pusă pe conturul figurii, apoi măsurată. Desen: figuri pe rețea, numărăm laturile pătrățelelor."],
      intrebari: ["Ce măsori când calculezi perimetrul?"],
      verificare: ["Calculează perimetrul a 3 figuri date."],
      diferentiere: ["**Sprijin:** figuri pe rețea, numărând.", "**Extindere:** latura lipsă când știm perimetrul."],
      materiale: ["sfoară", "riglă", "hârtie cu pătrățele"],
    },
  },
];
