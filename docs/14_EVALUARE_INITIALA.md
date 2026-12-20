# 14 · Evaluarea inițială Mate cu Sens (clasele I–V)

Evaluarea inițială pe abilități: copilul rezolvă testul în platformă, platforma corectează imediat, trainerul verifică punctajele parțiale (0,5 p), iar părintele primește **diagrama de diagnostic** colorată, cu interpretare și cu planul pe 12 ședințe.

- **Pagini:** `/profesor/evaluare-initiala` (alegerea hărții) și `/profesor/evaluare-initiala/[clasa]` (date → test → verificare trainer → diagrama de tipărit).
- **Cod:** harta în `src/continut/evaluare-initiala/harta.ts`, generarea și analiza în `src/servicii/evaluare-initiala.ts` (testat), diagrama în `src/componente/DiagramaDiagnostic.tsx`.
- **Itemii sunt originali:** fiecare item e generat de motorul platformei dintr-un subiect și un nivel (3 variante reproductibile). Nu se importă exerciții din alte surse (Mathnasium, Matepolis, edituri): termenii lor interzic folosirea într-un serviciu cu plată.

## Pe hârtie (profesorul descarcă fișele)

- **Pagina:** `/profesor/evaluare-initiala/[clasa]/hartie?varianta=1|2|3&mod=fisa|barem|ambele`. Se deschide de pe cardul fiecărei clase („📄 Fișa copilului”, „🔑 Barem”) sau din pagina evaluării, secțiunea „Pe hârtie”.
- **Fișa copilului:** A4 cu logo, câmpuri pentru nume, dată și trainer, itemii pe domenii, cu loc de răspuns. Numerotarea e aceeași ca pe ecran.
- **Baremul:** fiecare item cu răspunsul corect, plus **foaia de punctaj** a trainerului (nr., cod, nivel, răspuns corect, căsuțe 1 / ½ / 0, total).
- **Descărcare:** „⬇ Descarcă PDF” (`/api/pdf-evaluare`). Pe un server fără Chromium (Vercel), pagina deschide singură dialogul de tipărire, unde se alege „Salvează ca PDF”.
- **După test:** în pagina evaluării, „✍️ Copilul a lucrat pe hârtie: introduc punctajele”. Trainerul trece punctajele de pe foaie și generează aceeași diagramă de diagnostic.
- **Variantele:** aceeași variantă are aceleași întrebări pe hârtie și pe ecran. La reevaluarea de la ședința 12 se folosește altă variantă.

## Reguli

1. **Aceleași 7 domenii la toate clasele:** N Numere, C Calcul, F Fracții, P Probleme și raționament, G Geometrie, M Măsurări, D Date.
2. **Cod pe abilitate** (ex. `III-C2` = clasa a III-a, Calcul, abilitatea 2); fiecare item verifică o singură abilitate.
3. **Niveluri MEM** (Standardele naționale de evaluare, 2026): B = De bază, C = Consolidat, A = Avansat. Câte un item pe nivel; G, M, D au doar B și C.
4. **Testul se dă pe clasa încheiată:** sept.–ian. harta clasei anterioare, feb.–aug. harta clasei curente (`hartaRecomandata`).
5. **Punctaj pe item:** 1 = corect, 0,5 = metodă corectă cu greșeală de calcul (acordat de trainer), 0 = greșit sau nerezolvat.
6. **Culori pe abilitate:** 0–49% roșu (în formare, ședințele 1–4) · 50–79% galben (consolidare, ședințele 5–10) · 80–100% verde (menținere și provocări).
7. **Nivelul atins** = cel mai înalt nivel la care itemul e rezolvat complet.
8. **Abilitățile bonus** (ex. `II-F1`, fracții în clasa a II-a) apar în diagramă, dar nu intră în scor.

## Diagrama pentru părinte

Antet (copil, dată, trainer, hartă, variantă) · scorul în cerc, împărțit pe culori · rezumat · „Ce face deja bine” · „Ce lucrăm în următoarele 12 ședințe” · planul pe ședințe · detaliul pe domenii (bară, procent, nivel atins, itemii colorați) · interpretarea pe fiecare abilitate (opțională la tipărire) · „Cum ajutați acasă” · legenda culorilor.

## Ciclul de 12 ședințe

Evaluare inițială (varianta 1) → ședințele 1–4 pe abilitățile roșii → mini-verificare la ședința 4 → 5–8 consolidare → mini-verificare la ședința 8 → 9–12 nivel Avansat → reevaluare la ședința 12 cu altă variantă și diagrama „înainte / acum” (etapa următoare).

## Harta itemilor pe clase și niveluri

Coloanele B, C, A arată subiectul motorului (`id`) și nivelul de generare.

### Clasa I

MEM, OMEN 3418/2013 · pentru copii la finalul clasei I sau în clasa a II-a, semestrul I · 16 abilități · 39 itemi în scor · ~40 min

| Itemi | Cod | Domeniu | Abilitate | B · De bază | C · Consolidat | A · Avansat |
| --- | --- | --- | --- | --- | --- | --- |
| 1–3 | I-N1 | Numere | Formarea, citirea și scrierea numerelor 0–100 | Formăm numere (`num.formare`, usor) | Descompunem numere (`num.descompunere`, mediu) | Numere scrise cu litere (`num.litere`, provocare) |
| 4–6 | I-N2 | Numere | Compararea și ordonarea numerelor 0–100 | Comparăm numere (`num.comparare`, usor) | Comparăm numere (`num.comparare`, mediu) | Ordonăm numere (`num.ordonare`, provocare) |
| 7–8 | I-N3 | Numere | Numărare din 2 în 2, 5 în 5, 10 în 10; șiruri | Șiruri cu regulă (`num.sir`, usor) | Șiruri cu regulă (`num.sir`, mediu) | — |
| 9–11 | I-C1 | Calcul | Adunare și scădere 0–20, fără trecere peste ordin | Adunarea 0–20, fără trecere (`c1.plus20`, usor) | Scăderea 0–20, fără trecere (`c1.minus20`, mediu) | Scăderea 0–20, fără trecere (`c1.minus20`, provocare) |
| 12–14 | I-C2 | Calcul | Adunare și scădere 0–20, cu trecere peste ordin | Adunarea cu trecere peste 10 (`c1.plus-peste10`, usor) | Scăderea cu trecere peste 10 (`c1.minus-peste10`, mediu) | Adunări și scăderi până la 20 (`op.cadru10`, provocare) |
| 15–17 | I-C3 | Calcul | Adunare și scădere 0–100, fără trecere peste ordin | ZU ± U, fără trecere (`c1.zu-u`, usor) | ZU ± ZU, fără trecere (`c1.zu-zu`, mediu) | ZU ± ZU, fără trecere (`c1.zu-zu`, provocare) |
| 18–20 | I-C4 | Calcul | Adunare și scădere 0–100, cu trecere peste ordin | Adunarea cu trecere peste ordin (0–100) (`c1.trecere-plus`, usor) | Scăderea cu trecere peste ordin (0–100) (`c1.trecere-minus`, mediu) | Scăderea cu trecere peste ordin (0–100) (`c1.trecere-minus`, provocare) |
| 21–22 | I-C5 | Calcul | Adunare repetată; numărul care lipsește | Adunări repetate (`c1.repetat`, usor) | Numărul care lipsește (`c1.termen`, mediu) | — |
| 23–25 | I-P1 | Probleme și raționament | Probleme simple cu o operație | Probleme cu o operație (`pb.una`, usor) | Probleme cu o operație (`pb.una`, mediu) | Probleme cu o operație (`pb.una`, provocare) |
| 26–27 | I-P2 | Probleme și raționament | Limbaj matematic: sumă, diferență, „cu … mai mult/mai puțin” | Adevărat sau fals? (`pb.af`, usor) | Adevărat sau fals? (`pb.af`, mediu) | — |
| 28–29 | I-G1 | Geometrie | Orientare spațială | Unde se află? (`c1.pozitii`, usor) | Unde se află? (`c1.pozitii`, mediu) | — |
| 30–31 | I-G2 | Geometrie | Figuri plane și corpuri | Figuri plane (`geo.figuri`, usor) | Corpuri geometrice (`geo.corpuri`, mediu) | — |
| 32–33 | I-M1 | Măsurări | Lungime și capacitate | Măsurăm cu rigla (`mas.lungime`, usor) | Cât lichid este? (`mas.capacitate`, mediu) | — |
| 34–35 | I-M2 | Măsurări | Timp: zile, luni, ceasul | Zile, luni, ani (`timp.calendar`, usor) | Ceasul (`timp.ceas`, mediu) | — |
| 36–37 | I-M3 | Măsurări | Bani până la 100 lei | Câți bani sunt? (`bani.numara`, usor) | La magazin: plătește exact (`bani.plateste`, mediu) | — |
| 38–39 | I-D1 | Date | Sortare și tabele simple | Citim tabele (`date.tabel`, usor) | Pictograme (`date.pictograma`, mediu) | — |

### Clasa a II-a

MEM, OMEN 3418/2013 · pentru copii la finalul clasei a II-a sau în clasa a III-a, semestrul I · 17 abilități · 39 itemi în scor · ~45 min

| Itemi | Cod | Domeniu | Abilitate | B · De bază | C · Consolidat | A · Avansat |
| --- | --- | --- | --- | --- | --- | --- |
| 1–3 | II-N1 | Numere | Formarea, citirea și scrierea numerelor 0–1000 | Formăm numere (`num.formare`, usor) | Descompunem numere (`num.descompunere`, mediu) | Numere scrise cu litere (`num.litere`, provocare) |
| 4–6 | II-N2 | Numere | Compararea și ordonarea numerelor 0–1000 | Comparăm numere (`num.comparare`, usor) | Ordonăm numere (`num.ordonare`, mediu) | Cel mai mare, cel mai mic (`num.extreme`, provocare) |
| 7–8 | II-N3 | Numere | Șiruri după o regulă; numere pare și impare | Șiruri cu regulă (`num.sir`, usor) | Par sau impar? (`num.par-impar`, mediu) | — |
| 9–10 | II-C1 | Calcul | Adunare și scădere 0–1000, fără trecere peste ordin | Adunarea în coloană (`op.adunare`, usor) | Scăderea în coloană (`op.scadere`, usor) | — |
| 11–13 | II-C2 | Calcul | Adunare și scădere 0–1000, cu trecere peste ordin | Adunarea în coloană (`op.adunare`, mediu) | Scăderea în coloană (`op.scadere`, mediu) | Scăderea în coloană (`op.scadere`, provocare) |
| 14–16 | II-C3 | Calcul | Proba operațiilor; termen necunoscut | Numărul care lipsește (`op.termen`, usor) | Numărul care lipsește (`op.termen`, mediu) | Numărul care lipsește (`op.termen`, provocare) |
| 17–19 | II-C4 | Calcul | Înmulțirea ca adunare repetată; tabla înmulțirii | Grupe egale (`op.grupe`, usor) | Tabla înmulțirii (`op.tabla`, mediu) | Ordinea factorilor (`op.comutativ`, provocare) |
| 20–22 | II-C5 | Calcul | Împărțirea în părți egale | Împărțim în mod egal (`op.farfurii`, usor) | Tabla împărțirii (`op.impartire`, mediu) | Tabla împărțirii (`op.impartire`, provocare) |
| 23–25 | II-P1 | Probleme și raționament | Probleme cu 1–2 operații | Probleme cu o operație (`pb.una`, usor) | Probleme cu două operații (`pb.doua`, mediu) | Probleme cu două operații (`pb.doua`, provocare) |
| 26–27 | II-P2 | Probleme și raționament | Limbaj matematic și modelul în bare | Adevărat sau fals? (`pb.af`, usor) | Probleme: desenez modelul în bare (`pb.bare-desen`, mediu) | — |
| 28–29 | II-G1 | Geometrie | Orientare, poziții și linii | Unde se află? (`c1.pozitii`, mediu) | Punct, dreaptă, segment (`geo.linii`, mediu) | — |
| 30–31 | II-G2 | Geometrie | Figuri plane și axa de simetrie | Figuri plane (`geo.figuri`, usor) | Simetria (`geo.simetrie`, mediu) | — |
| 32–33 | II-M1 | Măsurări | Lungime, masă, capacitate | Măsurăm cu rigla (`mas.lungime`, usor) | Transformăm unități (`mas.transformari`, mediu) | — |
| 34–35 | II-M2 | Măsurări | Timp: ceasul și durate | Ceasul (`timp.ceas`, usor) | Cât timp a trecut? (`timp.durata`, mediu) | — |
| 36–37 | II-M3 | Măsurări | Bani: lei și bani, restul | Câți bani sunt? (`bani.numara`, usor) | Cât rest primești? (`bani.rest`, mediu) | — |
| 38–39 | II-D1 | Date | Date în tabele și pictograme | Citim tabele (`date.tabel`, usor) | Pictograme (`date.pictograma`, mediu) | — |
| 40–41 | II-F1 | Fracții | Fracții: jumătate, sfert (extensie Mate cu Sens) · **bonus, nu intră în scor** | Fracția: o parte din întreg (`fr.parte`, usor) | Jumătate, sfert din… (`fr.din-obiecte`, mediu) | — |

### Clasa a III-a

Matematică III–IV, OMEN 5003/2014 · pentru copii la finalul clasei a III-a sau în clasa a IV-a, semestrul I · 18 abilități · 45 itemi în scor · ~55 min

| Itemi | Cod | Domeniu | Abilitate | B · De bază | C · Consolidat | A · Avansat |
| --- | --- | --- | --- | --- | --- | --- |
| 1–3 | III-N1 | Numere | Formarea, citirea, scrierea și descompunerea numerelor 0–10 000 | Formăm numere (`num.formare`, usor) | Descompunem numere (`num.descompunere`, mediu) | Numere scrise cu litere (`num.litere`, provocare) |
| 4–6 | III-N2 | Numere | Comparare, ordonare și rotunjire | Comparăm numere (`num.comparare`, usor) | Ordonăm numere (`num.ordonare`, mediu) | Rotunjim numere (`num.rotunjire`, provocare) |
| 7–8 | III-N3 | Numere | Șiruri cu regulă; cifre romane | Șiruri cu regulă (`num.sir`, usor) | Cifre romane (`num.romane`, mediu) | — |
| 9–10 | III-C1 | Calcul | Adunare și scădere 0–10 000, fără trecere peste ordin | Adunarea în coloană (`op.adunare`, usor) | Scăderea în coloană (`op.scadere`, usor) | — |
| 11–13 | III-C2 | Calcul | Adunare și scădere 0–10 000, cu trecere peste ordin | Adunarea în coloană (`op.adunare`, mediu) | Scăderea în coloană (`op.scadere`, mediu) | Scăderea în coloană (`op.scadere`, provocare) |
| 14–16 | III-C3 | Calcul | Tabla înmulțirii și a împărțirii; împărțirea cu rest | Tabla înmulțirii (`op.tabla`, usor) | Tabla împărțirii (`op.impartire`, mediu) | Împărțirea cu rest (`op.rest`, mediu) |
| 17–19 | III-C4 | Calcul | Înmulțirea în concentrul 0–10 000 | Înmulțirea cu 10, 100, 1000 (`op.ori10`, usor) | Înmulțirea în coloană (`op.inmultire`, mediu) | Înmulțirea în coloană (`op.inmultire`, provocare) |
| 20–22 | III-C5 | Calcul | Ordinea efectuării operațiilor; număr necunoscut | Ordinea operațiilor (`op.ordine`, usor) | Ordinea operațiilor (`op.ordine`, mediu) | Numărul care lipsește (`op.termen`, provocare) |
| 23–25 | III-F1 | Fracții | Fracții cu numitor ≤10: citire, scriere, reprezentare | Fracția: o parte din întreg (`fr.parte`, usor) | Jumătate, sfert din… (`fr.din-obiecte`, mediu) | Fracția: o parte din întreg (`fr.parte`, provocare) |
| 26–28 | III-F2 | Fracții | Compararea fracțiilor; fracția dintr-un număr | Comparăm fracții (`fr.comparare`, usor) | Comparăm fracții (`fr.comparare`, mediu) | Fracția dintr-un număr (`fr.din-numar`, mediu) |
| 29–31 | III-P1 | Probleme și raționament | Probleme cu 2–3 operații; metoda figurativă | Probleme cu o operație (`pb.una`, mediu) | Probleme cu două operații (`pb.doua`, mediu) | Probleme: desenez modelul în bare (`pb.bare-desen`, provocare) |
| 32–33 | III-P2 | Probleme și raționament | Limbaj matematic și raționament | Adevărat sau fals? (`pb.af`, mediu) | Probleme de logică (`pb.logica`, mediu) | — |
| 34–35 | III-G1 | Geometrie | Linii și unghiuri | Punct, dreaptă, segment (`geo.linii`, usor) | Unghiuri (`geo.unghiuri`, mediu) | — |
| 36–37 | III-G2 | Geometrie | Figuri, corpuri, perimetru | Figuri plane (`geo.figuri`, mediu) | Perimetrul (`geo.perimetru`, mediu) | — |
| 38–39 | III-M1 | Măsurări | Lungime, masă, capacitate (unități standard) | Măsurăm cu rigla (`mas.lungime`, mediu) | Cântărim (`mas.masa`, mediu) | — |
| 40–41 | III-M2 | Măsurări | Timp: ceasul, calendarul, durate | Ceasul (`timp.ceas`, mediu) | Zile, luni, ani (`timp.calendar`, mediu) | — |
| 42–43 | III-M3 | Măsurări | Bani: plata și restul | La magazin: plătește exact (`bani.plateste`, mediu) | Cât rest primești? (`bani.rest`, mediu) | — |
| 44–45 | III-D1 | Date | Tabele și grafice cu bare | Citim tabele (`date.tabel`, mediu) | Grafice cu bare (`date.grafic`, mediu) | — |

### Clasa a IV-a

Matematică III–IV, OMEN 5003/2014 · pentru copii la finalul clasei a IV-a sau în clasa a V-a, semestrul I · 18 abilități · 45 itemi în scor · ~55 min

| Itemi | Cod | Domeniu | Abilitate | B · De bază | C · Consolidat | A · Avansat |
| --- | --- | --- | --- | --- | --- | --- |
| 1–3 | IV-N1 | Numere | Numere 0–1 000 000: clase, formare, citire, scriere | Formăm numere (`num.formare`, mediu) | Descompunem numere (`num.descompunere`, mediu) | Numere scrise cu litere (`num.litere`, provocare) |
| 4–6 | IV-N2 | Numere | Comparare, ordonare, rotunjire | Comparăm numere (`num.comparare`, mediu) | Ordonăm numere (`num.ordonare`, provocare) | Rotunjim numere (`num.rotunjire`, provocare) |
| 7–8 | IV-N3 | Numere | Șiruri și reguli; cifre romane | Șiruri cu regulă (`num.sir`, mediu) | Cifre romane (`num.romane`, mediu) | — |
| 9–11 | IV-C1 | Calcul | Adunare și scădere 0–1 000 000 | Adunarea în coloană (`op.adunare`, mediu) | Scăderea în coloană (`op.scadere`, mediu) | Scăderea în coloană (`op.scadere`, provocare) |
| 12–14 | IV-C2 | Calcul | Înmulțire cu 10, 100, 1000 și cu numere de 1–2 cifre | Înmulțirea cu 10, 100, 1000 (`op.ori10`, mediu) | Înmulțirea în coloană (`op.inmultire`, mediu) | Înmulțirea în coloană (`op.inmultire`, provocare) |
| 15–17 | IV-C3 | Calcul | Împărțire, cu rest; proba | Tabla împărțirii (`op.impartire`, usor) | Împărțirea cu rest (`op.rest`, mediu) | Împărțirea cu rest (`op.rest`, provocare) |
| 18–20 | IV-C4 | Calcul | Ordinea operațiilor, paranteze | Ordinea operațiilor (`op.ordine`, usor) | Ordinea operațiilor (`op.ordine`, mediu) | Ordinea operațiilor (`op.ordine`, provocare) |
| 21–22 | IV-C5 | Calcul | Aflarea numărului necunoscut | Numărul care lipsește (`op.termen`, mediu) | Numărul care lipsește (`op.termen`, provocare) | — |
| 23–25 | IV-F1 | Fracții | Fracții: reprezentare, comparare, ordonare | Fracția: o parte din întreg (`fr.parte`, mediu) | Comparăm fracții (`fr.comparare`, mediu) | Comparăm fracții (`fr.comparare`, provocare) |
| 26–28 | IV-F2 | Fracții | Adunare și scădere de fracții cu același numitor; fracția dintr-un număr | Adunăm și scădem fracții (`fr.operatii`, usor) | Adunăm și scădem fracții (`fr.operatii`, mediu) | Fracția dintr-un număr (`fr.din-numar`, provocare) |
| 29–31 | IV-P1 | Probleme și raționament | Metode aritmetice de rezolvare | Probleme cu două operații (`pb.doua`, mediu) | Probleme: desenez modelul în bare (`pb.bare-desen`, mediu) | Probleme cu două operații (`pb.doua`, provocare) |
| 32–33 | IV-P2 | Probleme și raționament | Probleme de logică și raționament | Probleme de logică (`pb.logica`, usor) | Probleme de logică (`pb.logica`, provocare) | — |
| 34–35 | IV-G1 | Geometrie | Unghiuri, paralele, perpendiculare, simetrie | Unghiuri (`geo.unghiuri`, mediu) | Simetria (`geo.simetrie`, mediu) | — |
| 36–37 | IV-G2 | Geometrie | Perimetru și arie | Perimetrul (`geo.perimetru`, mediu) | Aria (`geo.arie`, mediu) | — |
| 38–39 | IV-M1 | Măsurări | Multipli și submultipli; transformări | Transformăm unități (`mas.transformari`, mediu) | Transformăm unități (`mas.transformari`, provocare) | — |
| 40–41 | IV-M2 | Măsurări | Timp: durate și calendar | Cât timp a trecut? (`timp.durata`, mediu) | Zile, luni, ani (`timp.calendar`, provocare) | — |
| 42–43 | IV-M3 | Măsurări | Bani: calcule și rest | Cât rest primești? (`bani.rest`, mediu) | La magazin: plătește exact (`bani.plateste`, provocare) | — |
| 44–45 | IV-D1 | Date | Tabele și grafice: construire și interpretare | Citim tabele (`date.tabel`, provocare) | Grafice cu bare (`date.grafic`, provocare) | — |

### Clasa a V-a

Matematică V–VIII, 2017 · pentru copii în clasa a V-a (reevaluare) sau la finalul clasei a V-a · 13 abilități · 35 itemi în scor · ~50 min

| Itemi | Cod | Domeniu | Abilitate | B · De bază | C · Consolidat | A · Avansat |
| --- | --- | --- | --- | --- | --- | --- |
| 1–3 | V-N1 | Numere | Scriere, comparare, estimare și rotunjire | Comparăm numere (`num.comparare`, mediu) | Ordonăm numere (`num.ordonare`, provocare) | Rotunjim numere (`num.rotunjire`, provocare) |
| 4–6 | V-N2 | Numere | Puteri, pătrate perfecte | Puteri (`v.puteri`, usor) | Puteri (`v.puteri`, mediu) | Puteri (`v.puteri`, provocare) |
| 7–9 | V-N3 | Numere | Divizibilitate, numere prime | Divizibilitate (`v.divizibilitate`, usor) | Divizibilitate (`v.divizibilitate`, mediu) | Numere prime și compuse (`v.prime`, mediu) |
| 10–12 | V-C1 | Calcul | Ordinea operațiilor; factorul comun | Ordinea operațiilor și parantezele (`v.ordine`, usor) | Ordinea operațiilor și parantezele (`v.ordine`, mediu) | Factorul comun (`v.factor-comun`, mediu) |
| 13–15 | V-F1 | Fracții | Fracții ordinare: echivalență, comparare | Amplificarea și simplificarea (`v.fr-echivalente`, usor) | Compararea fracțiilor (`v.fr-comparare`, mediu) | Amplificarea și simplificarea (`v.fr-echivalente`, provocare) |
| 16–18 | V-F2 | Fracții | Operații cu fracții; fracții și procente dintr-un număr | Operații cu fracții (`v.fr-operatii`, usor) | Operații cu fracții (`v.fr-operatii`, mediu) | Fracția dintr-un număr (`fr.din-numar`, provocare) |
| 19–21 | V-F3 | Fracții | Fracții zecimale: transformare, comparare, aproximare | Fracții zecimale (`v.zecimale`, usor) | Fracții zecimale (`v.zecimale`, mediu) | Fracții zecimale (`v.zecimale`, provocare) |
| 22–24 | V-F4 | Fracții | Operații cu fracții zecimale | Operații cu fracții zecimale (`v.zecimale-op`, usor) | Operații cu fracții zecimale (`v.zecimale-op`, mediu) | Operații cu fracții zecimale (`v.zecimale-op`, provocare) |
| 25–27 | V-P1 | Probleme și raționament | Metode aritmetice de rezolvare | Metoda reducerii la unitate (`v.unitate`, mediu) | Metode de rezolvare (`v.metode`, mediu) | Metode de rezolvare (`v.metode`, provocare) |
| 28–29 | V-G1 | Geometrie | Segmente și unghiuri | Segmente (`v.segmente`, mediu) | Unghiuri: măsură și calcule (`v.unghiuri`, mediu) | — |
| 30–31 | V-G2 | Geometrie | Perimetru, arie, volum | Arii și volume (`v.arie-volum`, usor) | Arii și volume (`v.arie-volum`, mediu) | — |
| 32–33 | V-M1 | Măsurări | Transformări de unități de măsură | Transformăm unități (`mas.transformari`, mediu) | Transformăm unități (`mas.transformari`, provocare) | — |
| 34–35 | V-D1 | Date | Tabele și grafice | Citim tabele (`date.tabel`, mediu) | Grafice cu bare (`date.grafic`, mediu) | — |
