# Etapa 4 — Roluri, AI Memory Engine, rapoarte, Atelier

## Roluri (RBAC)

| Rol | Pagina de start | Vede |
|---|---|---|
| ELEV | `/elev` | jocuri, antrenament, „Temele mele”, Atelier, lecții |
| PROFESOR | `/profesor/clase` | clasele lui, elevii lor, teme, rapoarte, fișe |
| PARINTE | `/parinte` | doar copiii legați (`LegaturaParinte`), Atelier, lecții |
| ADMIN_SCOALA | `/admin` | tot ce vede profesorul, pentru toată școala |

Două niveluri de protecție:
1. `src/middleware.ts` — zona (prefixul URL) e deschisă doar rolurilor ei;
2. fiecare pagină/acțiune de server filtrează datele: `filtruClaseProfesor`, legătura părinte–copil, `filtruTemeElev`.

## Evenimente de învățare

Tabelul `EvenimentInvatare` (un rând pe exercițiu terminat): noțiune, corect din prima, încercări, cu ajutor,
tipul greșelii, faptul (`47+38`), răspunsul greșit, timp. Se scriu la finalul fiecărei sesiuni de antrenament
(`/api/sesiuni`, inclusiv temele de tip antrenament). Din ele se calculează tot restul.

## AI Memory Engine (`src/servicii/memorie.ts`)

- scor 0–100 pe noțiune: medie mobilă spre 100 (din prima), 55 (a doua încercare), 35, 15 (cu rezolvarea arătată);
- `repetaLa` = acum + 1 / 2 / 4 / 7 / 14 zile, după scor;
- `recomanda()` ordonează noțiunile scadente/slabe (+ greșelile din ultimele 21 de zile) și alege nivelul:
  Start (< 45), Antrenament (< 80), Campion.

## Diagnoza greșelilor (`src/servicii/diagnoza.ts`)

Determinist, pe fapt + răspunsul dat: `fara-transport`, `fara-imprumut`, `operatie-gresita`, `ordin-inversat`,
`fapt-tabla`, `aproape`. Pentru fiecare: mesaj pentru copil + pașii rezolvării cu numerele exercițiului.

## Rapoarte (`src/servicii/interventii.ts`)

`analizeaza(evenimente)` → noțiuni (procent, elevi sub 60%), greșeli frecvente (cu exemple reale și intervenția
Concret → Desen → Simbol + manipulativul din Atelier), elevi de sprijinit, plan pentru săptămâna viitoare.

## Stratul AI opțional (`src/servicii/llm.ts`)

`ANTHROPIC_API_KEY` (+ `AI_MODEL`, implicit `claude-haiku-5-5`). Folosit la „Explică-mi altfel” și la „Analiză AI”.
Fără cheie → textele deterministe. Nu se trimit nume de elevi.

## Atelier (`src/atelier/*`, `/elev/atelier/*`)

| Manipulativ | Componentă | În antrenament |
|---|---|---|
| Model în bare desenat | `ModelBare` | `baraDesen` (`pb.bare-desen`) |
| Blocuri U/Z/S cu schimb | `PlanseBlocuri` | `plansa` (`op.blocuri`) |
| Axa cu salturi | `AxaSalturi` | `axaSalturi` (`op.axa`) |
| Ceas cu ace trase | `CeasTras` | `ceas` interactiv (`timp.ceas`) |
| Plata cu bani trași | `PlataTrasa` | `magazin` (`bani.plateste`) |
| Fracții de colorat | `FractieInteractiva` | `fractie` interactiv |
| Finger Math | `MainiFingerMath` | `degete` interactiv |

Toate raportează valoarea construită (`onValoare`); trasul are mereu și alternativă prin atingere/butoane (tastatură, tablă).
