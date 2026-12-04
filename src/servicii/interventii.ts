/**
 * Rapoartele profesorului (și ale părintelui): greșeli frecvente + recomandări de intervenție.
 * v1 determinist, din evenimentele de învățare. Un model de limbaj (opțional, src/servicii/llm.ts)
 * poate reformula concluziile în text liber, dar cifrele și recomandările vin de aici.
 */
import { subiect } from "@/antrenament/registru";
import type { Domeniu } from "@/antrenament/tipuri";
import type { TipEroare } from "@/domeniu/progres";
import { NUME_EROARE } from "./diagnoza";

export interface Eveniment {
  elevId: string;
  subiect: string;
  corect: boolean;
  incercari: number;
  cuAjutor: boolean;
  eroare: string | null;
  fapt: string | null;
  raspunsDat: string | null;
  la: Date;
}

export interface Interventie {
  titlu: string;
  pasi: string[];
  /** manipulativul din Atelier potrivit (link) */
  atelier?: { nume: string; href: string };
}

/** Ce facem la clasă pentru fiecare tip de greșeală (metoda Concret → Desen → Simbol). */
export const INTERVENTII_EROARE: Record<TipEroare, Interventie> = {
  "fara-transport": {
    titlu: "Trecerea peste ordin la adunare",
    pasi: [
      "Concret: adunăm cu blocuri U/Z; când avem 10 unități, le „schimbăm” fizic pe o zece.",
      "Desen: schema zeci | unități, cu săgeata de schimb (10 U → 1 Z) desenată de copil.",
      "Simbol: calcul în coloană, cu cifra ținută minte scrisă mic deasupra zecilor.",
      "5 minute pe zi: 5 adunări cu trecere peste ordin, cu proba prin scădere.",
    ],
    atelier: { nume: "Blocuri U/Z/S", href: "/elev/atelier/blocuri" },
  },
  "fara-imprumut": {
    titlu: "Scăderea cu împrumut",
    pasi: [
      "Concret: din blocuri, „spargem” o zece în 10 unități înainte de a lua unitățile.",
      "Întrebarea de control, de pus cu voce tare: „Am destule unități ca să iau?”",
      "Desen: tăiem zecea împrumutată și scriem 10 + unitățile.",
      "Proba prin adunare la fiecare exercițiu, până devine reflex.",
    ],
    atelier: { nume: "Blocuri U/Z/S", href: "/elev/atelier/blocuri" },
  },
  "operatie-gresita": {
    titlu: "Alegerea operației",
    pasi: [
      "Înainte de calcul, copilul încercuiește semnul și spune operația cu voce tare.",
      "La probleme: modelul în bare înainte de calcul — întregul sau partea lipsește?",
      "Exerciții de tip „alege operația” fără calcul (doar semnul).",
    ],
    atelier: { nume: "Model în bare", href: "/elev/atelier/bare" },
  },
  "ordin-inversat": {
    titlu: "Valoarea de poziție (zeci / unități)",
    pasi: [
      "Construim numărul cu blocuri și îl citim „4 zeci și 7 unități”.",
      "Tabel de poziție Z | U pe fișă; copilul scrie cifrele în căsuțe.",
      "Finger Math: zecile pe mâna stângă, unitățile pe dreapta.",
    ],
    atelier: { nume: "Finger Math", href: "/elev/atelier/degete" },
  },
  "fapt-tabla": {
    titlu: "Automatizarea tablei înmulțirii",
    pasi: [
      "Întâi înțelegere: înmulțirea ca grupe egale (matrice de puncte, salturi pe axă).",
      "Strategii din fapte cunoscute: ×2 dublul, ×4 dublul dublului, ×5 jumătate din ×10, ×9 = ×10 − o grupă.",
      "Exersare amestecată, scurtă (5 minute/zi), cu atenție la timpul de răspuns, nu doar la corectitudine.",
      "Împărțirea legată imediat de înmulțire: 56 : 8 → ? × 8 = 56.",
    ],
    atelier: { nume: "Axa numerelor (salturi egale)", href: "/elev/atelier/axa" },
  },
  aproape: {
    titlu: "Numărarea precisă",
    pasi: [
      "Numărare din 1 în 1 și din 10 în 10 pe axă, cu degetul pe fiecare salt.",
      "Proba la fiecare rezultat.",
    ],
    atelier: { nume: "Axa numerelor", href: "/elev/atelier/axa" },
  },
  necunoscut: {
    titlu: "Înțelegerea noțiunii",
    pasi: ["Reluăm noțiunea cu material concret, apoi desen, apoi simbol.", "Exersare la nivelul Start, cu indicii."],
  },
};

/** Manipulativul potrivit fiecărui domeniu (când greșelile nu au un tip aritmetic). */
export const ATELIER_DOMENIU: Partial<Record<Domeniu, { nume: string; href: string }>> = {
  numeratie: { nume: "Blocuri U/Z/S", href: "/elev/atelier/blocuri" },
  operatii: { nume: "Axa numerelor", href: "/elev/atelier/axa" },
  probleme: { nume: "Model în bare", href: "/elev/atelier/bare" },
  fractii: { nume: "Fracții: colorează", href: "/elev/atelier/fractii" },
  timp: { nume: "Ceasul", href: "/elev/atelier/ceas" },
  bani: { nume: "Magazinul (plata cu bani)", href: "/elev/atelier/bani" },
};

export interface StatSubiect {
  subiect: string;
  titlu: string;
  incercari: number;
  /** % din prima */
  procent: number;
  cuAjutor: number;
  elevi: number;
  /** elevii cu sub 60% pe noțiune (minim 3 încercări) */
  eleviInDificultate: string[];
  eroriTop: { eroare: TipEroare; n: number }[];
}

export interface GreasealaFrecventa {
  eroare: TipEroare;
  nume: string;
  n: number;
  elevi: string[];
  /** exemple reale: „47+38 → 75” */
  exemple: string[];
  interventie: Interventie;
}

export interface RaportGreseli {
  totalEvenimente: number;
  procentGeneral: number;
  subiecte: StatSubiect[];
  greseli: GreasealaFrecventa[];
  /** elevi de sprijinit: id → noțiunile slabe */
  sprijin: { elevId: string; notiuni: string[]; procent: number }[];
  /** recomandări în ordinea priorității, pentru clasă */
  recomandari: { titlu: string; detalii: string; atelier?: { nume: string; href: string } }[];
}

const procent = (a: number, b: number) => (b ? Math.round((100 * a) / b) : 0);

export function analizeaza(ev: Eveniment[]): RaportGreseli {
  const peSubiect = new Map<string, Eveniment[]>();
  for (const e of ev) peSubiect.set(e.subiect, [...(peSubiect.get(e.subiect) ?? []), e]);

  const subiecte: StatSubiect[] = [...peSubiect.entries()].map(([id, l]) => {
    const peElev = new Map<string, Eveniment[]>();
    for (const e of l) peElev.set(e.elevId, [...(peElev.get(e.elevId) ?? []), e]);
    const eroriN = new Map<TipEroare, number>();
    for (const e of l) if (!e.corect && e.eroare) eroriN.set(e.eroare as TipEroare, (eroriN.get(e.eroare as TipEroare) ?? 0) + 1);
    return {
      subiect: id,
      titlu: subiect(id)?.titlu ?? id,
      incercari: l.length,
      procent: procent(l.filter((e) => e.corect).length, l.length),
      cuAjutor: l.filter((e) => e.cuAjutor).length,
      elevi: peElev.size,
      eleviInDificultate: [...peElev.entries()].filter(([, x]) => x.length >= 3 && procent(x.filter((e) => e.corect).length, x.length) < 60).map(([id]) => id),
      eroriTop: [...eroriN.entries()].filter(([t]) => t !== "necunoscut").sort((a, b) => b[1] - a[1]).slice(0, 3).map(([eroare, n]) => ({ eroare, n })),
    };
  }).sort((a, b) => a.procent - b.procent);

  const greseliMap = new Map<TipEroare, Eveniment[]>();
  for (const e of ev) if (!e.corect && e.eroare && e.eroare !== "necunoscut") greseliMap.set(e.eroare as TipEroare, [...(greseliMap.get(e.eroare as TipEroare) ?? []), e]);
  const greseli: GreasealaFrecventa[] = [...greseliMap.entries()].map(([eroare, l]) => ({
    eroare,
    nume: NUME_EROARE[eroare],
    n: l.length,
    elevi: [...new Set(l.map((e) => e.elevId))],
    exemple: [...new Set(l.filter((e) => e.fapt && e.raspunsDat).map((e) => `${e.fapt!.replace("x", " × ").replace("-", " − ").replace("+", " + ").replace(":", " : ")} → ${e.raspunsDat}`))].slice(0, 4),
    interventie: INTERVENTII_EROARE[eroare],
  })).sort((a, b) => b.elevi.length - a.elevi.length || b.n - a.n);

  const peElev = new Map<string, Eveniment[]>();
  for (const e of ev) peElev.set(e.elevId, [...(peElev.get(e.elevId) ?? []), e]);
  const sprijin = [...peElev.entries()].map(([elevId, l]) => {
    const slabe = subiecte.filter((s) => s.eleviInDificultate.includes(elevId)).map((s) => s.titlu);
    return { elevId, notiuni: slabe, procent: procent(l.filter((e) => e.corect).length, l.length) };
  }).filter((x) => x.notiuni.length > 0).sort((a, b) => a.procent - b.procent);

  const recomandari: RaportGreseli["recomandari"] = [];
  for (const g of greseli.slice(0, 3)) {
    recomandari.push({
      titlu: `${g.interventie.titlu} (${g.elevi.length} ${g.elevi.length === 1 ? "elev" : "elevi"})`,
      detalii: g.interventie.pasi.join(" "),
      atelier: g.interventie.atelier,
    });
  }
  for (const s of subiecte.filter((x) => x.procent < 60 && x.incercari >= 5).slice(0, 3)) {
    const dom = subiect(s.subiect)?.domeniu;
    if (recomandari.some((r) => r.titlu.startsWith(s.titlu))) continue;
    recomandari.push({
      titlu: `${s.titlu}: ${s.procent}% din prima`,
      detalii: `Reluați noțiunea la nivelul Start (cu desene) și dați o temă scurtă de 10 exerciții. ${s.eleviInDificultate.length ? `Lucrați separat cu ${s.eleviInDificultate.length} ${s.eleviInDificultate.length === 1 ? "elev" : "elevi"} sub 60%.` : ""}`,
      atelier: dom ? ATELIER_DOMENIU[dom] : undefined,
    });
  }
  return {
    totalEvenimente: ev.length,
    procentGeneral: procent(ev.filter((e) => e.corect).length, ev.length),
    subiecte,
    greseli,
    sprijin,
    recomandari,
  };
}

/** Rezumat de 2–3 fraze (fără AI), folosit ca bază și ca rezervă pentru textul generat. */
export function rezumatText(r: RaportGreseli, nume: (elevId: string) => string): string {
  if (!r.totalEvenimente) return "Încă nu există exerciții rezolvate în perioada aleasă.";
  const slab = r.subiecte.filter((s) => s.incercari >= 5).slice(0, 2);
  const g = r.greseli[0];
  const parti = [`Clasa a rezolvat ${r.totalEvenimente} exerciții, ${r.procentGeneral}% corect din prima încercare.`];
  if (slab.length) parti.push(`Cele mai grele noțiuni: ${slab.map((s) => `${s.titlu} (${s.procent}%)`).join(", ")}.`);
  if (g) parti.push(`Greșeala cea mai frecventă: ${g.nume.toLowerCase()} — ${g.elevi.length} ${g.elevi.length === 1 ? "elev" : "elevi"} (${g.elevi.slice(0, 4).map(nume).join(", ")}${g.elevi.length > 4 ? "…" : ""}).`);
  return parti.join(" ");
}
