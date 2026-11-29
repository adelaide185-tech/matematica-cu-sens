# Matematică cu Sens · Fabrica de Inteligență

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
| `src/curriculum/` | mapa curriculară: lecțiile Eduten (cl. I, III, IV), curriculumul „Matematică cu Sens” (cl. II), programa (cl. V) |
| `src/componente/svg/` | desenele SVG comune fișelor și jocurilor: numărătoare, fracții, ceas, axa numerelor |
| `src/componente/FisaPrint.tsx` | fișa A4 (antet, itemi, spațiu de lucru, rezolvări, barem) |
| `src/jocuri/` | progres, dificultate adaptivă, recompense, componente comune jocurilor |
| `src/app/` | paginile Next.js |
| `prisma/schema.prisma` | schema bazei de date (conturi, școli, licențe, teme, progres); încă neconectată |
| `docs/` | arhitectura și mapa curriculară |

## Stadiu

Gata și testat:
- 28 de generatoare
- fișe pe 4 niveluri cu barem și descriptori
- PDF
- 3 jocuri cu stele, trofee și dificultate adaptivă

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
