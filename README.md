# Matematică cu Sens · Fabrica de Inteligență

> **Colaboratori (UI/UX și dezvoltare):** începeți cu [`GHID_COLABORATORI.md`](GHID_COLABORATORI.md); auditul de interfață și prima listă de sarcini sunt în [`docs/13_AUDIT_UI_UX.md`](docs/13_AUDIT_UI_UX.md).

Aplicație web pentru profesorii și elevii claselor I–V: generator de fișe de lucru (4 niveluri, PDF elev + PDF cu rezolvări și barem) și jocuri interactive de matematică, aliniate cu programa școlară din România.

## Pornire locală

```bash
npm install
```

```bash
npm run dev
```

Aplicația pornește la http://localhost:3000.

- `/profesor`: generatorul de fișe
- `/elev`: jocurile (Scara, Numărătoarea magică, Pizza fracțiilor)
- `/elev/materiale`: materialele virtuale (blocuri baza 10, rekenrek, cadrul de 10, axa numerelor, tabla sutelor, modelul în bară), cu link de partajare
- `/elev/lectii`: lecții ghidate pe materiale (clasa a II-a)
- `/profesor/lectii`: lecțiile cu notele pentru profesor și modul „Proiectează la clasă”
- `/fisa?...`: pagina A4 de printare
- `/api/pdf?...`: descărcare PDF (are nevoie de Playwright + Chromium pe server)

## Conturi și baza de date

- Cu o bază de date configurată (Vercel + Neon setează automat `DATABASE_URL`), aplicația cere autentificare.
- Fără bază de date rulează în **mod demonstrativ**: fișe și jocuri, fără conturi.
- **Variabile în Vercel → Settings → Environment Variables:**
  - `ADMIN_EMAILS`: emailurile administratorilor, separate prin virgulă. Obligatorie pentru prima configurare.
  - `AUTH_SECRET`: recomandată; un șir aleator lung.
- **Prima configurare:** pe `/configurare`, un email din `ADMIN_EMAILS` își alege parola.
- **Administratorul** (`/admin`):
  - creează clase și conturi de profesori;
  - importă elevi din CSV (`nume, prenume, email`);
  - primește parolele temporare ca CSV sau ca bilețele de printat;
  - poate reseta parolele.
- La prima intrare, fiecare utilizator își schimbă parola temporară.
- Progresul din jocuri se salvează în cont (`/api/progres`).
- Migrările Prisma rulează automat la fiecare build (`scripts/migreaza.mjs`).

## Teste

```bash
npm test
```

Testele verifică fiecare generator, pentru fiecare clasă și fiecare nivel, pe 150 de seed-uri: rezultatele calculelor, împărțirea cu rest, scrierea numerelor cu litere, cifrele romane, reproductibilitatea fișelor și existența generatoarelor din curriculum.

## Structură

| Folder | Conținut |
|---|---|
| `src/motor/` | motorul de exerciții: `rng.ts` (seed reproductibil), `tipuri.ts`, `limba.ts` (numere în litere, acordul cu „de”), `barem.ts` (FB/B/S/I, note), `fisa.ts` (compunerea fișelor), `generatoare/*` |
| `src/curriculum/` | mapa curriculară: curriculumul „Matematică cu Sens” (cl. I și II, din `src/continut/clasa-N`), lecțiile Eduten (cl. III, IV), programa (cl. V) |
| `src/continut/` | cl. I și II: curriculum (JSON), teorie pe lecții, formule, teste (inițial, diagnostic, pe capitol, final); registrul `clase.ts` alimentează paginile `/invata/1` și `/invata/2` |
| `src/componente/svg/` | desenele SVG comune fișelor și jocurilor: numărătoare, fracții, ceas, axa numerelor |
| `src/componente/FisaPrint.tsx` | fișa A4 (antet, itemi, spațiu de lucru, rezolvări, barem) |
| `src/manipulative/` | materialele virtuale: logica pură (`logica.ts`, testată), componentele interactive, starea + linkul de partajare (`stare.ts`) |
| `src/lectii/` | lecțiile ghidate (pași, verificări, indicii, rezolvări) și notele pentru profesor |
| `src/jocuri/` | progres, dificultate adaptivă, recompense, componente comune jocurilor |
| `src/app/` | paginile Next.js |
| `prisma/schema.prisma` | schema bazei de date (conturi, școli, licențe, teme, progres); încă neconectată |
| `docs/` | arhitectura și mapa curriculară; evaluarea inițială în `14_EVALUARE_INITIALA.md` |

## Stadiu

Gata și testat:
- 28 de generatoare
- fișe pe 4 niveluri cu barem și descriptori
- PDF
- 3 jocuri cu stele, trofee și dificultate adaptivă
- Atelierul cu 6 materiale virtuale și 9 lecții ghidate pentru clasa a II-a (inspirate de Brainingcamp)

Gata (etapa 2):
- conturi cu roluri (administrator, profesor, elev)
- import CSV al elevilor
- progres salvat în PostgreSQL

Gata (etapa 3, fazele A + B din `docs/03_PLAN_JOCURI.md`):
- **antrenament pe noțiuni** (`/elev/antrenament`): 56 de subiecte pentru clasele I–IV
  - numerație, operații, probleme
  - fracții, măsurări, timp, bani
  - geometrie și organizarea datelor
  - clasa a V-a: puteri, ordinea operațiilor, divizibilitate, numere prime, fracții ordinare și zecimale, media aritmetică, segmente, unghiuri, arii și volume
- fișele au exerciții la toate lecțiile claselor I–V
- sesiuni de 10/20/50/100 exerciții unice; mod mixt cu mai multe subiecte amestecate
- indicii pas cu pas, pauză și reluare, ecran final cu verdict pe noțiune
- link direct pentru profesori: `/elev/antrenament?clasa=2&subiecte=op.tabla,op.impartire&nivel=mediu&n=50`

Generatorul de calcul (`/profesor/calcul`, detalii în `docs/04_GENERATOR_CALCUL.md`):
- 5–200 de exerciții; adunare, scădere, înmulțire, împărțire, operații combinate, ecuații simple, calcul mintal
- intervale numerice, cu/fără trecere peste ordin, împărțire exactă sau cu rest, așezare în coloană; mai multe tipuri în aceeași fișă
- previzualizare instantă și regenerarea oricărui exercițiu
- PDF (fișă; fișă + barem), Word (.docx), CSV
- teme și teste online pentru o grupă sau un elev, cu cronometru, verificare automată și rezultate pentru profesor
- verificare matematică: teste automate + SymPy (`npm run valideaza:sympy`)

Clasa a III-a: teme și jocuri (`/profesor/clasa3`, detalii în `docs/05_CLASA3_JOCURI.md`):
- 8 capitole din programă, cu opțiuni; 10–100 de exerciții; fișă PDF cu barem
- 5 mini-jocuri: Cursa contra cronometrului, Perechi, Balanța, Detectivul, Constructorul
- trimise ca joc online unei grupe sau unui elev; rezultate cu medalie, acuratețe, timp mediu și greșeli, actualizate automat

Clasa I · jocuri și fișe pe capitole (`/profesor/clasa1`):
- 9 capitole, selectabile individual sau combinat:
  - numerele 0–100;
  - adunarea și scăderea 0–20 și 0–100, cu opțiunea „doar fără trecere / cu trecere / amestecat”;
  - termenul necunoscut (□);
  - geometrie și orientare spațială;
  - timpul, banii, lungimea;
  - probleme cu una sau două operații.
- 10, 15, 20, 25, 50 sau 100 de exerciții unice; același cod dă aceleași exerciții pe fișă, în barem și în joc
- 5 mini-jocuri pentru elev (`/elev/clasa1`, `src/jocuri/clasa1/`):
  - Numără și grupează;
  - Cursa prietenoasă (cronometru opțional, oprit implicit);
  - Potrivește perechile / Memory;
  - Balanța numerelor;
  - Căsuța magică.
- interfață pentru copii: butoane mari, tastatură numerică pe ecran, citirea cerinței cu voce (🔊)
- PDF A4 cu font mare, pe 2–3 coloane; „Fișă + Barem” cu răspunsurile pe pagină separată
- atribuire ca joc interactiv unei grupe sau unui elev; fiecare răspuns se verifică pe server
- raportul profesorului:
  - medalie (🥉 ≥ 50%, 🥈 ≥ 75%, 🥇 ≥ 90%, 💎 100%);
  - acuratețe din prima;
  - timp total și pe exercițiu;
  - rezultate pe capitole;
  - unde a greșit fiecare elev
- motorul (`src/motor/clasa1/`) e testat în `clasa1.test.ts`:
  - toate numerele sunt în concentrul ales, fără negative;
  - regula „fără trecere” e respectată (unități ≤ 9 la adunare, fără împrumut la scădere);
  - fără exerciții duplicate în joc sau pe fișă;
  - reproductibil din seed

Clasa a II-a: mini-jocuri (`/profesor/clasa2`, detalii în `docs/06_CLASA2_JOCURI.md`):
- conținut pe noțiunile din antrenament, 3 niveluri, greșeli tipice etichetate, numere cu litere și ora spusă românește
- Perechi rapide, Bule care cad, Scara, Completează căsuțele, Balanța (și „echilibrează”), Ordonează, Memorie, Ceasul (citește ora / mută acele), Magazinul (plătește exact, câți bani sunt, rest), Provocarea în imagini, Integrama numerelor, Ținte, Mix automat și puzzle-ul de recompensă; semafor pe elevi, raport pentru părinți, diplomă, CSV; fișă PDF cu barem; trimitere ca joc; raport cu greșeli tipice

Clasa a IV-a, semestrul al II-lea (`/profesor/clasa4`, detalii în `docs/07_CLASA4_JOCURI.md`):
- cele 12 capitole din cuprins, fiecare pe Nivel 1 / Nivel 2: geometrie, corpuri, metoda figurativă, încercări, estimare, logică și probabilități, tabele, etaloane, capacitate, lungime, masă, timp
- desene SVG (drepte, figuri, corpuri, tabele, bile, segmente), fișă PDF cu barem și fișă „Exerciții rezolvate” pas cu pas
- aceleași 5 jocuri ca la clasa a III-a, trimise ca temă, cu rezolvarea arătată după greșeală și rapoarte la profesor
- verificare independentă cu SymPy (`scripts/valideaza_clasa4.py`, parte din `npm run valideaza:sympy`)

Clasa a V-a (`/profesor/clasa5`, detalii în `docs/09_CLASA5_JOCURI.md`):
- 10 capitole pe Nivel 1 / Nivel 2: puteri, ordinea operațiilor, factor comun, divizibilitate, numere prime, metode de rezolvare, fracții ordinare, fracții zecimale, segmente și unghiuri, arii și volume
- fișă PDF cu barem și exerciții rezolvate; aceleași 5 jocuri; teme verificate pe server; validare SymPy (`scripts/valideaza_clasa5.py`)

Estimare și metacogniție (Singapore Math), detalii în `docs/15_ESTIMARE_METACOGNITIE.md`:
- exercițiul „Estimez, apoi calculez” 🎯 (noțiunea `est.inainte`, clasele I–V): copilul estimează, calculează exact și verifică „Are sens?”
- în generatorul de calcul, „Caseta de estimare”: „Estimez ≈ ___ · Are sens? ☐ Da ☐ Verific” sub fiecare calcul și estimarea în barem

Jocuri arcade pentru clasele I–V (`/elev/arcade`, detalii în `docs/10_JOCURI_ARCADE.md`):
- Baloanele, Cursa cu porți și Racheta: 30 de puncte pe întrebare, 3 inimioare care scad punctajul fără să oprească jocul, rezolvarea după a doua greșeală, 3 viteze, pauză, mouse + atingere + tastatură, progres salvat în cont
- profesorul (`/profesor/arcade`) vede întrebările, previzualizează și trimite jocul ca temă sau test; serverul recalculează punctajul din alegerile elevului; rezultatele apar în rapoartele obișnuite

Engleză 4–6 ani (`/engleza`, din meniul „Cursuri”, detalii în `docs/11_ENGLEZA_4_6.md`):
- 9 unități (Colours, Numbers, Animals, Family, Body, Food, Toys, Clothes, Weather), conținut original, totul pe ascultare (copiii nu citesc încă)
- Cartonașe, Ascultă și atinge, Perechi; dificultatea după vârstă (4, 5 sau 6 ani); stele salvate și în cont
- generator de fișe pentru educatoare (`/profesor/engleza`): 6 tipuri de exerciții cu imagini, PDF cu „fișa educatoarei” (ce se citește + răspunsuri)

Modulul ELEV, clasa a II-a (pasul 1, `docs/02_MAPA_CURRICULARA.md` rămâne referința istorică):
- curriculumul clasei a II-a stă în `src/continut/clasa-2/curriculum.json`: 8 capitole după programă (Cap. 0 Recapitulare … Cap. 7 Date și probleme), **Fracții capitol separat**, cu introducerea la Împărțire; id-uri stabile `c2-lNN`, iar linkurile vechi `l24`–`l55` funcționează în continuare
- contractele comune pentru modulele Elev / Profesor / Părinte: `src/domeniu/` (curriculum, lecții cu materiale, teste, progres, AI)
- **Finger Math** (`src/motor/fingerMath.ts`, `src/antrenament/mecanici/Degete.tsx`): mâna dreaptă = unități (degetul mare = 5), mâna stângă = zeci (degetul mare = 50); subiectul de antrenament „Numerele pe degete” (`fm.degete`), fișe tipăribile și atelierul `/elev/atelier/degete`. Degetele arată 0–99, deci Finger Math intră în lecțiile clasei I (0–31, 0–100, adunare/scădere) și, la clasa a II-a, doar în Cap. 0 Recapitulare

Gata (etapa 4, detalii în `docs/05_ROLURI_AI_ATELIER.md`):
- **3 actori cu roluri (RBAC)**: Elev / Profesor / Părinte (+ Administrator)
  - profesorul creează conturi de părinte din pagina clasei (`/profesor/clase/[id]`); un părinte poate avea mai mulți copii
  - părintele (`/parinte`) vede doar copiii legați de contul lui: progres pe noțiuni, greșeli frecvente cu sfaturi pentru acasă, temele, ce să exerseze
  - middleware-ul închide fiecare zonă pe rol; datele (al cui copil, a cui clasă) se verifică și pe server, în fiecare pagină/acțiune
- **Profesor** (`/profesor/clase`): clasele mele, atribuire de teme joc/antrenament către clasă sau elev (nivel fix sau adaptiv), rezultate pe temă, **raport cu greșeli frecvente și recomandări de intervenție** (`/profesor/clase/[id]/raport`), legături spre generatorul de fișe (PDF + barem)
- **AI Memory Engine** (`src/servicii/memorie.ts`): stăpânire pe noțiune + repetiție spațiată; „Temele mele” recomandă noțiunile slabe/scadente la nivelul potrivit
- **Feedback pas cu pas** (`src/servicii/diagnoza.ts`): la greșeală, recunoaște tipul (fără „ține minte”, fără împrumut, operație greșită, tabla înmulțirii, cifre inversate) și explică pe numerele exercițiului
- **Atelierul interactiv** (`/elev/atelier`): model în bare desenat, blocuri U/Z/S cu tragere și schimburi, axa numerelor cu salturi, Finger Math, fracții de colorat, ceas cu ace trase, magazin cu bani trași
- noțiuni noi cu răspuns construit: `pb.bare-desen`, `op.axa`, `op.blocuri`; ceasul și magazinul din antrenament folosesc acum ace și bani trași

AI opțional: cu `ANTHROPIC_API_KEY` în Vercel (și, opțional, `AI_MODEL`), explicațiile „Explică-mi altfel” și analiza din raportul profesorului sunt scrise de un model de limbaj. Fără cheie, totul funcționează cu reguli deterministe. Modelului nu i se trimit niciodată nume de elevi.

Urmează:
- rapoarte pe capitole din curriculum (nu doar pe noțiuni)
