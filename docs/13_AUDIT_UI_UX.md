# Audit UI/UX · Fabrica de Inteligență / Mate cu Sens

*Decembrie 2026 · versiunea de pe `main` (commit `22c3a92`)*

## Pe scurt

Platforma are **conținut foarte bogat** și o bază vizuală caldă și prietenoasă cu copiii:
- mascota Sclipici;
- carduri colorate;
- butoane mari în zona elevului;
- pagini de tipărit îngrijite.

Problemele nu țin de „cum arată” o pagină anume, ci de **organizare**. Modulele au fost construite pe rând (clasele I–V, Atelier, lecții, arcade, teme, părinte), iar fiecare și-a adus propria navigare și propriile denumiri.

**Cele 5 îmbunătățiri cu cel mai mare efect:**
1. **Spațiul profesorului** devine un tablou de bord pe 4 grupe, nu o listă de 10 carduri înaintea generatorului de fișe.
2. **O singură navigare** pe rol (Profesor / Elev / Părinte), cu „înapoi” formulat la fel peste tot.
3. **Zona elevului** primește 4 intrări clare („Învăț”, „Exersez”, „Construiesc”, „Temele mele”), în locul a 5 denumiri care se confundă.
4. **Un singur sistem vizual**: o paletă, un font de titluri, un fundal, aceleași componente.
5. **Telefonul**: pagina de start și paginile foarte lungi (lecții, antrenament) se scurtează și se pliază.

## Metodă

- **29 de pagini** verificate pe **desktop** (1366 × 860) și pe **telefon** (iPhone 13, 390 × 844), cu capturi de ecran.
- **Măsurători automate** pe fiecare pagină:
  - lățimea depășită (derulare orizontală);
  - ținte de atingere mai mici de 40 px;
  - text mai mic de 13 px;
  - titluri `h1`, etichete lipsă, erori JavaScript.
- **Analiză manuală**: drumurile principale ale profesorului (o fișă PDF, o temă, o lecție de proiectat) și ale elevului (un joc, o lecție, un test).
- **Context**: rulat în modul demonstrativ (fără conturi). Paginile care cer cont s-au văzut doar în varianta „fără cont”.

## Ce merge bine (de păstrat)

- **Nicio pagină nu depășește lățimea telefonului** (0 px de derulare orizontală pe toate cele 29).
- **0 erori JavaScript** în consolă, pe desktop și pe telefon.
- **Zona elevului respectă ținta de atingere**: 0 elemente sub 40 px pe paginile de jocuri. Tokenul `--spacing-tinta: 4rem` (64 px) funcționează.
- **Contrast bun în zona elevului**: text `#2b2540` pe fundal crem `#fbf4e6`, contrast de aproximativ 13:1.
- **Pagini de tipărit (fișe, teste, bareme) foarte bune**: curate, A4, fără elemente de interfață.
- **Cardurile cu bordură colorată sus** formează deja un limbaj vizual recognoscibil, folosit în Atelier, lecții și jocuri.
- **Mișcarea se oprește** pentru cine a cerut-o din sistem (`prefers-reduced-motion`).

---

## Probleme, în ordinea priorității

Efort estimat: **S** = câteva ore · **M** = 1–2 zile · **L** = 3–5 zile.

### P1 · Organizare și navigare (impact mare)

#### 1. Spațiul profesorului nu are o pagină de pornire
- **Ce se întâmplă:** `/profesor` este *generatorul de fișe*, dar coloana lui din stânga conține întâi **10 carduri de navigare** cu culori diferite: calcul, lecții I/II, arcade, Engleză, clasele II, III, IV, V, apoi clasa I la final. Abia după ele urmează formularul („1. Clasa”).
- **Dovadă:** pe telefon, „1. Clasa” începe la **~960 px**, sub primul ecran. Pagina are 3 788 px.
- **De ce contează:** profesorul nu vede dintr-o privire ce poate face. Ordinea claselor (II, III, IV, V, I) pare întâmplătoare.
- **Propunere:** pagină nouă „Spațiul profesorului” cu **4 grupe** și un **selector de clasă comun** (I–V) sus:
  1. **Pregătesc ora**: lecții cu teorie, lecții cu materiale, materiale virtuale;
  2. **Fișe de lucru**: generator pe lecții, generator de calcul, fișe pe clasă;
  3. **Teme, teste și jocuri**: temele mele, jocuri pe clasă, arcade;
  4. **Clasele mele**: elevi, părinți, rapoarte.

  Generatorul de fișe se mută pe o pagină proprie (ex. `/profesor/fise`).
- **Fișiere:** `src/app/profesor/page.tsx`, `src/app/profesor/layout.tsx`. **Efort: M**

#### 2. Trei sisteme de navigare și 12 feluri de a spune „înapoi”
- **Ce se întâmplă:** coexistă trei sisteme:
  - bara contului (`BaraCont`: Clasele mele, Fișe, Lecții, Calcul, Teme, Jocuri…);
  - meniul „📚 Cursuri”;
  - butoanele-pastilă proprii fiecărei zone (de exemplu în `/invata`: „Generator de fișe”, „Generator de calcul”, „Lecții, teste, barem”).

  Linkurile de întoarcere au **12 formulări**: „← Fișe pe lecții” (7×), „← Înapoi” (4×), „← Jocuri” (4×), „← Toate temele”, „← Acasă”, „← Meniul”, „← Atelierul”, „← Clasele mele”…
- **De ce contează:** utilizatorul nu își formează o hartă mentală. Același loc are nume diferite, iar locuri diferite au același nume.
- **Propunere:**
  - **o bară de sus unică pe rol**: logo → acasă; 4–5 secțiuni ale rolului; contul;
  - **firimituri de pâine** („Clasa a II-a › Cap. 1 › Compararea numerelor”), cum există deja în lecții;
  - „înapoi” = numele locului-părinte, întotdeauna.
- **Fișiere:** `src/componente/BaraCont.tsx`, `src/componente/MeniuCursuri.tsx`, layout-urile `src/app/*/layout.tsx`. **Efort: M–L**

#### 3. Zona elevului: denumiri care se confundă
- **Ce se întâmplă:** pe `/elev` apar, una lângă alta, intrări cu nume foarte apropiate:
  - „Antrenament pe noțiuni”;
  - „Lecții și teste”;
  - „Atelierul interactiv”;
  - „Lecții cu materiale”;
  - „Materiale virtuale”.

  Plus jocurile clasei, arcade și „Temele mele”. Pentru un copil de 7–10 ani (și pentru părinte), „Atelier”, „Materiale” și „Lecții cu materiale” sunt practic același lucru.
- **Propunere:** **4 uși mari**, cu verb și pictogramă:

  | Ușa | Ce cuprinde |
  |---|---|
  | **📖 Învăț** | lecții, teste, formule |
  | **🎮 Exersez** | antrenament, jocurile clasei, arcade |
  | **🧩 Construiesc** | Atelier, materiale virtuale |
  | **✏️ Temele mele** | temele de la profesor și recomandările |

  Fiecare ușă duce la o pagină cu opțiunile ei.
- **Fișiere:** `src/app/elev/(meniu)/page.tsx`. **Efort: M**

### P2 · Consecvență vizuală și telefon

#### 4. Două identități vizuale în aceeași aplicație
- **Ce se întâmplă:**
  - **două palete**: `mov` `#6a59a7` (folosit de ~360 de ori: `bg-mov`, `bg-mov-deschis`, `bg-mov-inchis`) și violetul oficial al Fabricii `#5b3fb8` (`bg-violet`, folosit de 4 ori);
  - **două fonturi**: Quicksand (start, profesor) și Nunito (elev, lecții);
  - **două fundaluri**: gradientul Fabricii (start, elev) și crem (lecții, jocuri).
- **De ce contează:** trecerea dintre zone pare trecerea în altă aplicație.
- **Propunere:**
  - o decizie de **design system** documentată: paleta finală, apoi tokenii din `src/app/globals.css` (`@theme`) aliniați la ea, astfel încât `mov` să devină violetul oficial sau invers;
  - **un font pentru titluri și unul pentru text**;
  - fundalul crem pentru zonele de lucru, gradientul doar pentru paginile de intrare.
- **Fișiere:** `src/app/globals.css`, `src/app/fonturi.css`. **Efort: M** (schimbarea tokenilor se propagă automat).

#### 5. Ținte mici și text mic în uneltele profesorului
- **Ce se întâmplă:** generatoarele folosesc pastile mici (`text-xs`, `px-2 py-1`):

  | Pagina | Elemente < 40 px | Texte < 13 px |
  |---|---|---|
  | `/profesor/clasa2` | 59 | 52 |
  | `/profesor/calcul` | 52 | 8 |
  | `/profesor/clasa3` | 31 | 20 |
  | `/profesor/clasa1` | 17 | 27 |

- **De ce contează:** profesorii lucrează des pe tabletă sau pe tabla interactivă.
- **Propunere:** minimum **44 px** pentru tot ce se apasă și **14 px** pentru text, în toată zona profesorului. O componentă comună `Pastila` (selectabilă) în `src/componente/ui.tsx`, folosită în toate generatoarele.
- **Efort: M**

#### 6. Pagini foarte lungi pe telefon
- **Ce se întâmplă:**

  | Pagina | Lungime pe telefon |
  |---|---|
  | `/invata/2` (49 de lecții deschise) | 8 265 px |
  | `/elev/antrenament` | 6 764 px |
  | `/invata/2/lectii/…` | 5 611 px |
  | `/elev/clasa2` | 4 945 px |

- **Propunere:**
  - **capitole pliabile**: doar capitolul curent deschis;
  - **cuprins lipit sus** în lecție (există deja un „Cuprins”, dar nu rămâne vizibil la derulare);
  - la antrenament, **domeniile pliabile** (Numerație, Operații…).
- **Efort: S–M**

#### 7. Pagina de start pe telefon: alegerea rolului e prea jos
- **Ce se întâmplă:** pe telefon, primul ecran e ocupat aproape în întregime de portretul mascotei. Cardurile „Sunt profesor / elev / părinte” încep la **~1 160 px**, adică pe al doilea ecran.
- **Propunere:** pe telefon, portret mic alături de salut și imediat dedesubt **cele 3 butoane de rol**. Cursurile vin după ele.
- **Fișiere:** `src/app/page.tsx`. **Efort: S**

#### 8. Antrenament pe telefon: bara „Începe” acoperă lista
- **Ce se întâmplă:** bara fixă de jos („Alege cel puțin un subiect” + „Începe ▶”) acoperă ultimele subiecte și ocupă ~20% din ecran.
- **Propunere:** bară mai joasă (un rând), care apare abia după ce copilul alege ceva, și spațiu liber la finalul listei.
- **Fișiere:** `src/app/elev/(meniu)/antrenament/`. **Efort: S**

### P3 · Finisaje și accesibilitate

| # | Problemă | Propunere | Efort |
|---|---|---|---|
| 9 | `/profesor/calcul`: 6 câmpuri (operație, „de la”, „până la”) fără etichetă legată de câmp | `<label htmlFor>` sau `aria-label` | S |
| 10 | Paginile profesorului au **2 titluri `h1`** | un singur `h1` pe pagină | S |
| 11 | Contoarele elevului „⭐ 0” și „🧠 0” fără explicație | etichetă la atingere („Stelele tale”, „Exerciții rezolvate”) | S |
| 12 | Pastilele selectate (fundal mov) conțin emoji închise la culoare, cu contrast slab | emoji în cerc alb sau fără emoji pe varianta selectată | S |
| 13 | Paginile fără cont (`/profesor/teme`, `/profesor/clase`, `/parinte`, `/elev/teme`) arată un rând de text simplu, fără navigare | componentă comună „Stare goală”: mascota, explicație, buton „Intră în cont” / „Înapoi” | S |
| 14 | Cardul „Engleză · ÎN CURÂND” arată la fel de activ ca un curs deschis | variantă estompată (opacitate, fără umbră la trecere) | S |
| 15 | Ordinea claselor diferă între pagini (I–V în selectoare, II-III-IV-V-I în cardurile profesorului) | mereu I → V | S |

---

## Plan propus pentru colaborator

| Etapă | Ce conține | Rezultat |
|---|---|---|
| **1. Fundația** (≈ 1 săptămână) | P2-4: paleta, fonturile, tokenii; componentele comune (`Pastila`, `Card`, `StareGoala`, `BaraNavigare`); P3 | un sistem vizual unic, pe care se sprijină restul |
| **2. Navigarea** (≈ 1–2 săptămâni) | P1-1: spațiul profesorului; P1-2: bara unică și firimiturile; P1-3: cele 4 uși ale elevului | utilizatorul știe mereu unde e și unde poate merge |
| **3. Telefonul** (≈ 1 săptămână) | P2-5…P2-8: ținte, pagini lungi, pagina de start, antrenament | platforma comodă pe telefon și pe tabletă |

**Primele sarcini recomandate** (mici, vizibile, fără risc): **#7** (start pe telefon), **#14** (cardul ÎN CURÂND), **#15** (ordinea claselor), **#10** (un `h1` pe pagină), **#13** (stare goală).

## Anexă: măsurători (telefon, iPhone 13)

| Pagina | Elemente clicabile | Ținte < 40 px | Text < 13 px | Lungime |
|---|---|---|---|---|
| `/` | 9 | 1 | 4 | 2 009 px |
| `/profesor` | 41 | 11 | 9 | 3 788 px |
| `/profesor/clasa1` | 43 | 17 | 27 | 3 392 px |
| `/profesor/clasa2` | 85 | 59 | 52 | 3 597 px |
| `/profesor/clasa3` | 61 | 30 | 20 | 3 260 px |
| `/profesor/calcul` | 93 | 50 | 8 | 3 377 px |
| `/profesor/arcade` | 21 | 11 | 5 | 2 416 px |
| `/elev` | 17 | 0 | 0 | 2 841 px |
| `/elev/clasa2` | 50 | 0 | 0 | 4 945 px |
| `/elev/antrenament` | 72 | 0 | 0 | 6 764 px |
| `/elev/atelier` | 8 | 1 | 7 | 1 928 px |
| `/invata/2` | 68 | 15 | 2 | 8 265 px |
| `/invata/2/lectii/c2-l09` | 26 | 21 | 3 | 5 611 px |
| `/invata/2/teste` | 47 | 27 | 10 | 2 892 px |

Pe toate cele 29 de pagini: 0 px de derulare orizontală, 0 erori JavaScript, 0 imagini fără `alt`.
