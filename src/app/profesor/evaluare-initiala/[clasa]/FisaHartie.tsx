"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { raspunsPentruCopil } from "@/antrenament/tipuri";
import { DOMENII, hartaClasa, NUME_NIVEL, type Domeniu, type NivelMEM } from "@/continut/evaluare-initiala/harta";
import { genereazaEvaluare, ORDINE_DOMENII, type ItemEvaluare } from "@/servicii/evaluare-initiala";
import type { ItemGenerat } from "@/servicii/generare";
import type { NivelElev } from "@/domeniu/niveluri";
import { ItemHartie } from "@/app/invata/[clasa]/teste/[test]/PeHartie";

export type ModHartie = "fisa" | "barem" | "ambele";
const NIVEL_ELEV: Record<NivelMEM, NivelElev> = { B: "start", C: "antrenament", A: "campion" };
const deGenerat = (x: ItemEvaluare): ItemGenerat => ({ ex: x.ex, puncte: 1, nivel: NIVEL_ELEV[x.nivel], sectiune: 0 });

/**
 * Evaluarea inițială pe hârtie: fișa copilului (A4, cu loc de răspuns), baremul și foaia de punctaj
 * a trainerului. Aceeași variantă are aceleași întrebări, cu aceleași numere, ca în platformă:
 * punctajele de pe foaie se introduc apoi în platformă și se generează diagrama de diagnostic.
 */
export function FisaHartie({ clasa }: { clasa: number }) {
  const harta = hartaClasa(clasa)!;
  const q = useSearchParams();
  const router = useRouter();
  const varianta = [1, 2, 3].includes(Number(q.get("varianta"))) ? Number(q.get("varianta")) : 1;
  const m = q.get("mod");
  const mod: ModHartie = m === "barem" || m === "ambele" ? m : "fisa";
  const pentruPdf = q.get("pdf") === "1";
  const itemi = useMemo(() => genereazaEvaluare(harta, varianta), [harta, varianta]);
  const domeniuDin = useMemo(() => new Map(harta.abilitati.map((a) => [a.cod, a.bonus ? null : a.domeniu])), [harta]);
  const maxim = itemi.filter((x) => !x.bonus).length;

  // „Descarcă PDF” fără Chromium pe server: pagina deschide singură dialogul de tipărire
  useEffect(() => {
    if (q.get("tipareste") !== "1") return;
    const t = setTimeout(() => window.print(), 800);
    return () => clearTimeout(t);
  }, [q]);

  const seteaza = (k: string, v: string) => {
    const p = new URLSearchParams(q.toString());
    p.set(k, v);
    p.delete("tipareste");
    router.replace(`?${p}`, { scroll: false });
  };

  const sectiuni: { titlu: string; itemi: ItemEvaluare[] }[] = [
    ...ORDINE_DOMENII.map((d: Domeniu) => ({ titlu: DOMENII[d].nume, itemi: itemi.filter((x) => domeniuDin.get(x.cod) === d) })),
    { titlu: "Bonus (nu intră în punctaj)", itemi: itemi.filter((x) => x.bonus) },
  ].filter((s) => s.itemi.length);

  const antet = (barem: boolean) => (
    <header className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-gray-800 pb-2">
      <div className="flex items-start gap-3">
        <img src="/brand/logo-orizontal.jpg" alt="Fabrica de Inteligență" className="h-10 w-auto" />
        <div>
          <div className="text-sm">Matematică cu Sens · {harta.nume}</div>
          <h1 className="text-xl font-bold">Evaluare inițială{barem ? " · BAREM și foaia de punctaj" : ""}</h1>
          <div className="text-sm">Varianta {varianta} · {maxim} itemi în punctaj{itemi.length > maxim ? ` + ${itemi.length - maxim} bonus` : ""} · {maxim} puncte · aproximativ {harta.minute} de minute</div>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <div>{barem ? "Copil" : "Nume"}: ______________________</div>
        <div>Data: _____________ Trainer: ____________</div>
      </div>
    </header>
  );

  const lista = (barem: boolean) => sectiuni.map((s) => (
    <section key={s.titlu} className="mt-5">
      <h2 className="border-b-2 border-gray-400 pb-1 text-lg font-bold">{s.titlu}</h2>
      <ol>{s.itemi.map((x) => <ItemHartie key={x.nr} nr={x.nr} item={deGenerat(x)} barem={barem} />)}</ol>
    </section>
  ));

  const foaiaDePunctaj = (
    <section className="mt-6 print:break-before-page">
      <h2 className="text-lg font-bold">Foaia de punctaj (trainer)</h2>
      <p className="text-sm text-gray-700">1 = corect · ½ = metodă corectă, greșeală de calcul · 0 = greșit sau nerezolvat. Introduceți apoi punctajele în platformă: Evaluare inițială → „Copilul a lucrat pe hârtie”.</p>
      <table className="mt-2 w-full border-collapse text-sm">
        <thead>
          <tr className="border-b-2 border-gray-700 text-left">
            <th className="py-1 pr-2">Nr.</th><th className="pr-2">Cod</th><th className="pr-2">Nivel</th><th className="pr-2">Răspuns corect</th>
            <th className="w-10 text-center">1</th><th className="w-10 text-center">½</th><th className="w-10 text-center">0</th>
          </tr>
        </thead>
        <tbody>
          {itemi.map((x) => (
            <tr key={x.nr} className="border-b border-gray-300 align-top" style={{ breakInside: "avoid" }}>
              <td className="py-1 pr-2 font-bold">{x.nr}</td>
              <td className="pr-2">{x.cod}{x.bonus ? " (bonus)" : ""}</td>
              <td className="pr-2">{NUME_NIVEL[x.nivel]}</td>
              <td className="pr-2">{raspunsPentruCopil(x.ex)}</td>
              {[0, 1, 2].map((k) => <td key={k} className="text-center"><span className="inline-block h-4 w-4 border border-gray-700 align-middle" /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-base font-bold">Total: ________ din {maxim} puncte (fără bonus) · ________ %</p>
      <p className="mt-1 text-xs text-gray-600">Pe abilitate: 0–49% roșu (în formare) · 50–79% galben (consolidare) · 80–100% verde (menținere).</p>
    </section>
  );

  const pdf = `/api/pdf-evaluare?clasa=${clasa}&varianta=${varianta}&mod=${mod}`;

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 print:max-w-none print:p-0">
      {!pentruPdf && (
        <div className="mb-4 space-y-3 rounded-2xl bg-galben-deschis p-4 print:hidden">
          <nav className="text-sm"><Link href="/profesor/evaluare-initiala" className="text-mov underline">Evaluare inițială</Link> › <Link href={`/profesor/evaluare-initiala/${clasa}`} className="text-mov underline">{harta.nume}</Link> › Pe hârtie</nav>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold">Ce tipăresc:</span>
            {([["fisa", "📄 Fișa copilului"], ["barem", "🔑 Barem + foaia de punctaj"], ["ambele", "📚 Amândouă"]] as const).map(([k, t]) => (
              <button key={k} onClick={() => seteaza("mod", k)} aria-pressed={mod === k}
                className={`rounded-xl px-3 py-2 font-semibold ${mod === k ? "bg-mov text-white" : "bg-white text-mov ring-1 ring-mov/30"}`}>{t}</button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold">Varianta:</span>
            {[1, 2, 3].map((v) => (
              <button key={v} onClick={() => seteaza("varianta", String(v))} aria-pressed={varianta === v}
                className={`h-10 w-10 rounded-full font-bold ${varianta === v ? "bg-mov text-white" : "bg-white text-mov ring-1 ring-mov/30"}`}>{v}</button>
            ))}
            <span className="text-sm text-gray-700">Aceeași variantă are aceleași întrebări ca în platformă. Folosiți altă variantă la reevaluarea de la ședința 12.</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={pdf} className="rounded-2xl bg-mov px-5 py-2 text-lg font-bold text-white shadow">⬇ Descarcă PDF</a>
            <button onClick={() => window.print()} className="rounded-2xl bg-white px-5 py-2 text-lg font-bold text-mov shadow ring-1 ring-mov/30">Tipărește 🖨️</button>
          </div>
        </div>
      )}

      {mod !== "barem" && (
        <article className="rounded-2xl bg-white p-6 shadow print:rounded-none print:p-0 print:shadow-none">
          {antet(false)}
          <p className="mt-3 text-sm">Lucrează singur(ă). Dacă nu știi o întrebare, treci mai departe și revino la final.{clasa === 1 ? " Trainerul citește enunțurile cu voce tare." : ""}</p>
          {lista(false)}
        </article>
      )}
      {mod !== "fisa" && (
        <article className={`rounded-2xl bg-white p-6 shadow print:rounded-none print:p-0 print:shadow-none ${mod === "ambele" ? "mt-10 print:mt-0 print:break-before-page" : ""}`}>
          {antet(true)}
          {lista(true)}
          {foaiaDePunctaj}
        </article>
      )}
    </main>
  );
}
