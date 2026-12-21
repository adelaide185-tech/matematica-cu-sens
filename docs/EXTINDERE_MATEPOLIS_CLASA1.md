# Extindere incrementală Mate cu SENS — Clasa I
Decizie 21.12.2026: păstrăm cele 49 de lecții, 9 capitole, ID-uri, generatoare și evaluări. Catalogul curriculum-v2.propunere.json este o propunere istorică neactivată, înlocuită ca direcție de acest document. Nu importăm conținut protejat.
Surse: [Matepolis](https://matepolis.ro/clasa/1), MAPARE_MATEPOLIS_CLASA1.md, src/antrenament/subiecte/{numeratie,geometrie,masurari,clasa1,date,probleme,estimare}.ts, src/continut/clasa-1/teorie/cap6–8.ts și teste.ts.
## Delta confirmată la nivel de generatoare inspectate
| MP | Lecție existentă | Extindere | Reutilizare |
|---|---|---|---|
| 10 | L20 | Deducerea unui număr 0–100 din indicii cu soluție unică | num.extreme (actual clase II–IV; variantă separată C1) |
| 15 | L16/L20 | Estimarea vizuală a cantităților înainte de numărare | c1.numara, mecanici obiecte; distinct de est.inainte |
| 16 | L20 | Aproximare la zecea apropiată 0–100 | num.rotunjire (actual II–V; variantă C1) |
| 42 | L37 | Ghicitori și logică accesibilă 6–7 ani | pb.logica (actual II–V; adaptare C1) |
| 51 | L41 | Recunoașterea paralelipipedului dreptunghic | geo.corpuri îl exclude la C1, mecanica există |
| 57 | L42 | Metrul și relația 1 m = 100 cm | mas.transformari începe la II; fără conversii complexe |
| 68 | L46 | Sfertul de oră, ca extensie | timp.ceas; teoria îl menționează deja ca extensie |
| 71–73 | L47 | Echivalențe, buget și rest în lei | bani.plateste există; bani.rest începe la II |
| 77 | L48 | Clasificare simultană după două criterii | teoria o menționează; generator dedicat de verificat |
## Nu duplicăm
Paritatea (num.par-impar), orientarea liniilor (c1.linii), frontiera (teorie L38), rigla (mas.lungime), calendarul (L45), leu/ban și plata exactă (L47, bani.plateste), colectarea datelor (L48), estimarea calculului (est.inainte).
## Audit înainte de implementare
Reprezentarea grafică a figurilor, axa 0–100, vocabularul operațiilor, compunerea problemelor, alegerea operației după sens, estimarea măsurătorilor și echivalențele monetare: verificare mecanici și generatori înainte de a adăuga ceva. Nu sunt declarate lipsuri certe.
## Evaluări suplimentare propuse
Există 11 definiții în TESTE_CLASA_1 (inițial, diagnostic, 8 formative, final). Propuneri: evaluare cap0, două evaluări intermediare cumulative, 6 provocări tematice (estimare, calcul fără trecere, calcul cu trecere, geometrie, măsurări, ceas), evaluare distinctă bani. Nu se impune atingerea a 23 de teste; se evită redundanța. Toate sunt propuneri, nu teste active.
## Acceptare
Adăugări fără eliminări; generatori noi cu ID-uri distincte sau reutilizare compatibilă; limite C1, seed determinist, teste, Profesor/Elev/PDF; validare curriculară oficială a extensiilor. Nu se modifică main.