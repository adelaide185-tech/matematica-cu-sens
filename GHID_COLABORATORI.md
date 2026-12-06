# Ghid pentru colaboratori · Fabrica de Inteligență / Mate cu Sens

Bine ai venit! Ghidul acesta îți arată cum pornești proiectul, unde sunt lucrurile și ce reguli urmăm, ca să poți lucra la **interfață și experiența utilizatorului (UI/UX)** din prima zi.

Prima listă de sarcini e în **[`docs/13_AUDIT_UI_UX.md`](docs/13_AUDIT_UI_UX.md)**.

---

## 1. Ce este platforma

O aplicație web educațională, în limba română, cu trei tipuri de utilizatori:

| Rol | Ce face | Zona |
|---|---|---|
| **Profesor** | generează fișe (PDF cu barem), trimite teme și jocuri, vede rapoarte, proiectează lecții | `/profesor/*` |
| **Elev** (6–11 ani) | învață (lecții, teste), exersează (jocuri, antrenament), construiește (Atelier) | `/elev/*`, `/invata/*` |
| **Părinte** | vede progresul copilului și ce să exerseze acasă | `/parinte` |

**Cursuri:** *Mate cu SENS* (matematică, clasele I–V) și *Engleză* (4–6 ani), aceasta din urmă marcată „ÎN CURÂND”.

## 2. Tehnologii

| Ce | Cu ce |
|---|---|
| Framework | **Next.js 15** (App Router) + **React 19** |
| Limbaj | **TypeScript** |
| Stiluri | **Tailwind CSS 4**: clase direct în componente; tokenii în `src/app/globals.css` |
| Animații | Framer Motion, canvas-confetti |
| Bază de date | PostgreSQL (Neon) prin **Prisma** |
| Găzduire | **Vercel**: deploy automat din GitHub |
| Calitate | Vitest (teste), ESLint, verificare matematică cu SymPy |

Codul a fost scris cu ajutorul Claude Code (AI), dar e cod standard Next.js / React, fără platformă închisă.

## 3. Pornire în 5 minute

Ai nevoie de **Node.js 20+** și **Git**.

```bash
git clone https://github.com/adelaide185-tech/matematica-cu-sens.git
```

```bash
cd matematica-cu-sens
```

```bash
npm install
```

```bash
npm run dev
```

Deschide http://localhost:3000.

**Fără bază de date**, aplicația pornește în **mod demonstrativ**: toate paginile se deschid fără cont, ceea ce e ideal pentru lucrul pe interfață. Nu e nevoie de niciun fișier `.env`.

> Vrei și conturi (teme, rapoarte, părinți)? Ai nevoie de un PostgreSQL. Copiezi `.env.example` în `.env`, completezi `DATABASE_URL` și `ADMIN_EMAILS`, apoi rulezi `npx prisma migrate deploy` și îți setezi parola la `/configurare`. Pentru UI/UX, de obicei nu e necesar.

## 4. Harta proiectului

```
src/
├── app/                 ← PAGINILE (fiecare folder = o adresă din site)
│   ├── page.tsx           pagina de start (/)
│   ├── globals.css        ★ culori, fonturi, stiluri comune, stiluri de tipărire
│   ├── fonturi.css        fonturile (Quicksand, Nunito), găzduite local
│   ├── profesor/          zona profesorului (generatoare, teme, clase, lecții)
│   ├── elev/              zona elevului; (meniu)/ = paginile cu meniul elevului
│   ├── invata/[clasa]/    lecții cu teorie, teste, formule (clasele I și II)
│   ├── parinte/           zona părintelui
│   ├── fisa/              paginile A4 de tipărit (fișe, bareme)
│   └── api/               rute de server (PDF, progres) — nu e zonă UI
├── componente/          ★ componente comune: ui.tsx, BaraCont, MeniuCursuri, Mascota, InCurand…
├── jocuri/              jocurile pe clase (c2…c5, clasa1, arcade)
├── atelier/             Atelierul interactiv (bare, blocuri, axă, ceas, bani…)
├── manipulative/        materialele virtuale (blocuri, rekenrek, tabla sutelor…)
├── antrenament/         antrenamentul pe noțiuni (mecanici vizuale)
├── engleza/             cursul de Engleză 4–6 ani
├── motor/ continut/ curriculum/ lectii/   ⚠ conținutul matematic și generatoarele
└── lib/ servicii/ domeniu/                ⚠ logică de server, conturi, AI
public/
├── brand/               logo-uri, mascota Sclipici (portret, scenă)
└── fonturi/             fișierele de font
```

★ = unde vei lucra cel mai des · ⚠ = nu modifica fără să discutăm (vezi secțiunea 7)

### Paginile principale

| Adresa | Ce e |
|---|---|
| `/` | start: mascota, cursurile, alegerea rolului |
| `/profesor` | generatorul de fișe pe lecții (azi e și „pagina de pornire” a profesorului) |
| `/profesor/clasa1` … `/profesor/clasa5` | jocuri și fișe pe clasă |
| `/profesor/calcul` | generatorul de calcul |
| `/profesor/lectii` | lecții cu materiale, de proiectat la clasă |
| `/profesor/teme`, `/profesor/clase` | teme trimise, clase și rapoarte (cer cont) |
| `/elev` | meniul elevului |
| `/elev/clasa2` … `/elev/clasa5`, `/elev/arcade` | jocuri |
| `/elev/antrenament` | antrenament pe noțiuni |
| `/elev/atelier` | Atelierul interactiv |
| `/elev/materiale` | materialele virtuale |
| `/invata/1`, `/invata/2` | lecții, teste, formule |
| `/parinte` | zona părintelui (cere cont) |
| `/mascota` | prezentarea mascotei |

## 5. Sistemul vizual actual

### Culori (`src/app/globals.css`, blocul `@theme`)
Fiecare token devine automat clasă Tailwind (`bg-mov`, `text-violet-inchis`, `ring-galben` etc.).

| Token | Valoare | Folosit pentru |
|---|---|---|
| `mov` / `mov-inchis` / `mov-deschis` | `#6a59a7` / `#4f4183` / `#ece9f6` | culoarea principală a aplicației (cea mai folosită) |
| `violet` / `violet-inchis` | `#5b3fb8` / `#3d2689` | violetul oficial al Fabricii (din ilustrația mascotei) |
| `lavanda`, `cyan` (+ variante) | `#f2c5f9`, `#8be6f2` | accente de brand, fundalul `.fundal-fabrica` |
| `galben` / `galben-deschis` | `#f9c50f` / `#fff6d6` | butoane de acțiune pentru copii, etichete „ÎN CURÂND” |
| `verde`, `albastru`, `portocaliu` | `#2e9e5b`, `#2f6fd1`, `#e07a1f` | capitole, niveluri, stări |
| `crem`, `hartie`, `cerneala` | `#fbf4e6`, `#fffaf1`, `#2b2540` | zona elevului: fundal cald, carduri, text (contrast ~13:1) |

> ⚠ Există două violete (`mov` și `violet`). Unificarea lor e prima sarcină din audit (P2-4).

### Fonturi
- **Quicksand**: start și zona profesorului (`--font-sans`).
- **Nunito**: zona elevului și lecțiile (clasa `.font-nunito`). Are diacriticele românești corecte (ș, ț cu virgulă).
- Fonturile sunt **găzduite local** (`public/fonturi/`, declarate în `src/app/fonturi.css`). **Nu folosi `next/font/google`**: a stricat build-ul pe Vercel.

### Repere de interfață
- **Ținta de atingere** în zona elevului: `h-tinta` = **64 px** (copii, tabletă, tablă interactivă). În rest: minimum **44 px**.
- **Carduri**: colțuri foarte rotunjite (`rounded-3xl`), umbră ușoară, adesea o **bordură colorată sus** în culoarea capitolului.
- **Mascota Sclipici**: `src/componente/Mascota.tsx`, cu 4 stări: `salut`, `bucuros`, `ganditor`, `incurajare`. Ilustrațiile oficiale sunt în `public/brand/`.
- **Mișcare redusă**: în `.zona-elev`, animațiile se opresc pentru `prefers-reduced-motion`.
- **Tipărire**: clasele `.fisa*` și `print:` produc foi A4 curate. Verifică orice schimbare pe o fișă cu Ctrl+P.

## 6. Reguli de lucru

### Texte
- **Toată interfața e în limba română, cu diacritice**, cu **ș și ț cu virgulă** (nu ş/ţ cu sedilă).
- Ton cald, simplu, la persoana a II-a pentru copii („Alege…”, „Ai reușit!”), politicos pentru adulți.
- Cifre: virgula zecimală românească (`3,5`), nu punctul.
- Ghilimele românești: „…”.

### Cod
- **Denumirile din cod sunt în română** (`Mascota`, `BaraCont`, `alegeClasa`). Păstrează convenția.
- Stiluri: **clase Tailwind în componentă**; valorile repetate devin **tokeni** în `@theme`, nu culori scrise direct (`#hex`).
- Componente noi, refolosibile, în `src/componente/`.
- Accesibilitate:
  - butoane cu text sau cu `aria-label`;
  - câmpuri cu `<label>`;
  - un singur `h1` pe pagină;
  - emoji decorative cu `aria-hidden`.

### Flux Git
1. Creezi o **ramură nouă** din `main`, de exemplu `ui/bara-navigare`.
2. Faci modificările și rulezi verificările de mai jos.
3. Deschizi un **Pull Request** spre `main`. Vercel publică automat o **previzualizare** cu link propriu, pe care o putem vedea împreună.
4. După aprobare, unim în `main`, care se publică pe site.

### Verificări înainte de Pull Request
Toate trebuie să treacă:

```bash
npx tsc --noEmit
```

```bash
npm run lint
```

```bash
npm test
```

```bash
npm run build
```

Verifică vizual pe **desktop**, pe **telefon** (DevTools → modul dispozitiv, ex. iPhone 13) și, pentru fișe, în **previzualizarea de tipărire**.

## 7. Ce să nu modifici fără să discutăm

- **`src/motor/`, `src/continut/`, `src/curriculum/`, `src/lectii/`, `src/antrenament/subiecte/`**: generatoarele de exerciții și conținutul matematic, verificate automat (sute de teste și SymPy). Textele de interfață din ele se pot corecta, logica nu.
- **`prisma/`**: schema și migrările bazei de date.
- **`src/lib/`, `src/servicii/`, `src/middleware.ts`, `src/app/api/`**: conturi, permisiuni, salvarea progresului.
- **Adresele paginilor**: profesorii au linkuri salvate și fișe tipărite cu coduri. Dacă o pagină se mută, vechea adresă trebuie să redirecționeze.

## 8. Contact și materiale
- **Codul:** https://github.com/adelaide185-tech/matematica-cu-sens
- **Auditul UI/UX și prima listă de sarcini:** `docs/13_AUDIT_UI_UX.md`
- **Documentația modulelor:** `docs/` (arhitectură, jocuri pe clase, Engleză, mascota și vocea)
- **Brand:** `public/brand/` (logo-uri, mascota)
