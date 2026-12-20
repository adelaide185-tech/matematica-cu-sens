# Estimare și metacogniție (Singapore Math: „Are sens?”)

Copilul își formează reflexul **Estimează → Calculează → Verifică dacă are sens**: spune întâi cam cât o să iasă, calculează exact, apoi compară rezultatul cu estimarea, înainte să-l predea.

## 1. Pe clase (unde se potrivește natural cu programa)

| Clasa | Operații | Strategia | Exemplu |
|---|---|---|---|
| I | adunare, scădere 0–20 | comparăm cu 10; proba prin operația inversă | 7 + 6: lui 7 îi lipsesc 3 până la 10, 6 > 3, deci rezultatul trece de 10 |
| a II-a | adunare, scădere până la 100 / 1 000 | rotunjim la cea mai apropiată zece | 47 + 38 ≈ 50 + 40 = 90 |
| a III-a | adunare, scădere până la 10 000; înmulțire | rotunjim la sute; factorul mare la zeci | 56 × 7 ≈ 60 × 7 = 420 |
| a IV-a | toate cele 4 operații | numere compatibile la împărțire; prindem erorile de 10× | 252 : 6 ≈ 240 : 6 = 40 |
| a V-a | toate, cu numere mari | estimare prin ordinul de mărime | 348 × 27 ≈ 300 × 30 = 9 000 |

Harta e în cod: `HARTA_ESTIMARE` din `src/motor/estimare/estimare.ts`.

## 2. Pe ecran: exercițiul „Estimez, apoi calculez” 🎯

Noțiunea de antrenament **`est.inainte`** există pentru clasele I–V, pe 3 niveluri, la domeniul „Operații”.
- **Pasul 1:** copilul alege estimarea dintre 3 variante (la clasa I: „mai puțin de 10” / „mai mult de 10”), fără să calculeze.
  - Variantele greșite sunt erori tipice: la adunare și scădere, rotunjiri greșite (cu 2 zeci sau sute mai mult ori mai puțin); la înmulțire și împărțire, un zero în plus sau în minus.
  - Feedbackul e formativ: dacă a ales greșit, vede strategia pe numerele exercițiului („47 ≈ 50, iar 38 ≈ 40…”) și merge mai departe, fără să piardă puncte.
- **Pasul 2:** scrie rezultatul exact și apasă **„🤔 Are sens?”**. Platforma îi spune dacă rezultatul e aproape de estimare. Apoi apasă „Verifică”. Se punctează rezultatul exact.
- **Indiciile** urcă treptat: strategia de estimare, proba prin operația inversă (fără rezultat), apoi rezolvarea.
- **Lecțiile** în care apare: clasa I (adunarea și scăderea cu trecere peste 10, proba), clasa a II-a (rotunjirea, adunarea și scăderea cu trecere peste ordin, proba, recapitularea). Link direct: `/elev/antrenament/porneste?clasa=2&subiecte=est.inainte&nivel=mediu&n=10`.

**Fișiere:** `src/antrenament/subiecte/estimare.ts`, `src/antrenament/mecanici/Estimare.tsx`.

## 3. Pe fișe: caseta de estimare

În **Generatorul de calcul** (`/profesor/calcul`) → secțiunea „3. Aranjare” → **„Caseta de estimare (Singapore Math)”**.
- Sub fiecare calcul cu o singură operație: `Estimez: ≈ ____   Are sens? ☐ Da ☐ Verific din nou`.
- Sus, pe fișă, caseta standard: „Estimează → Calculează → Verifică dacă are sens”.
- Fișa trece pe cel mult 2 coloane, ca să fie loc de scris.
- Baremul arată și estimarea: `739 · estimare: 370 + 370 = 740`.
- Operațiile combinate și ecuațiile nu primesc casetă, fiindcă estimarea lor nu e o singură rotunjire.

Opțiunea se salvează în codul fișei (`estimare: true`), deci linkul, PDF-ul și tema online păstrează aceeași fișă.

## 4. Verificare
`src/motor/estimare/estimare.test.ts` verifică:
- exemplele de mai sus;
- pe 400 de exerciții pentru fiecare clasă și nivel:
  - rezultatul exact e corect și rămâne în concentrul clasei;
  - există exact o variantă corectă, iar variantele greșite chiar nu au sens;
  - rezultatul exact are mereu sens față de estimare;
  - eroarea de 10× e prinsă mereu;
- mesajele nu dezvăluie rezultatul înainte de rezolvare.
