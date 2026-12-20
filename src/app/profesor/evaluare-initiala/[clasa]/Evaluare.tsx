"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { raspunsPentruCopil, verificaRaspuns } from "@/antrenament/tipuri";
import { DOMENII, hartaClasa, NUME_NIVEL, type NivelMEM } from "@/continut/evaluare-initiala/harta";
import { DiagramaDiagnostic, type DateEvaluare } from "@/componente/DiagramaDiagnostic";
import { abilitatiOrdonate, analizeaza, genereazaEvaluare, type ItemEvaluare, type Punctaj } from "@/servicii/evaluare-initiala";
import type { ItemGenerat } from "@/servicii/generare";
import type { NivelElev } from "@/domeniu/niveluri";
import { deVerificat, ItemTest } from "@/app/invata/[clasa]/teste/[test]/RulareTest";

type Faza = "date" | "test" | "verificare" | "raport";
const NIVEL_ELEV: Record<NivelMEM, NivelElev> = { B: "start", C: "antrenament", A: "campion" };
const CHEIE_TRAINER = "mcs-evaluare-trainer";

interface Stare {
  faza: Faza;
  date: DateEvaluare;
  raspunsuri: Record<number, unknown>;
  punctaje: Record<number, Punctaj>;
  curent: number;
  /** copilul a lucrat pe foaia tipărită: trainerul introduce direct punctajele */
  peHartie?: boolean;
}

const azi = () => new Date().toLocaleDateString("ro-RO");

function arata(v: unknown): string {
  if (v === undefined || v === null || v === "") return "—";
  if (Array.isArray(v)) return v.map((x) => (x === "" ? "_" : String(x))).join(", ");
  if (typeof v === "object") return "răspuns pe desen";
  return String(v);
}

function deGenerat(x: ItemEvaluare): ItemGenerat {
  return { ex: x.ex, puncte: 1, nivel: NIVEL_ELEV[x.nivel], sectiune: 0 };
}

export function Evaluare({ clasa }: { clasa: number }) {
  const harta = hartaClasa(clasa)!;
  const cheie = `mcs-evaluare-${clasa}`;
  const [s, setS] = useState<Stare>({ faza: "date", date: { copil: "", data: "", trainer: "", varianta: 1 }, raspunsuri: {}, punctaje: {}, curent: 0 });
  const [incarcat, setIncarcat] = useState(false);
  const [cuInterpretare, setCuInterpretare] = useState(true);

  // reluăm o evaluare începută (ex. pagina reîncărcată pe tabletă); altfel pornim cu data de azi
  useEffect(() => {
    try {
      const salvat = sessionStorage.getItem(cheie);
      if (salvat) setS(JSON.parse(salvat));
      else setS((x) => ({ ...x, date: { ...x.date, data: azi(), trainer: localStorage.getItem(CHEIE_TRAINER) ?? "" } }));
    } catch {
      setS((x) => ({ ...x, date: { ...x.date, data: azi() } }));
    }
    setIncarcat(true);
  }, [cheie]);
  useEffect(() => {
    if (!incarcat) return;
    try { sessionStorage.setItem(cheie, JSON.stringify(s)); } catch {}
  }, [s, cheie, incarcat]);

  const itemi = useMemo(() => genereazaEvaluare(harta, s.date.varianta), [harta, s.date.varianta]);
  const raport = useMemo(() => analizeaza(harta, itemi, s.punctaje), [harta, itemi, s.punctaje]);
  const pune = useCallback((i: number, v: unknown) => setS((x) => ({ ...x, raspunsuri: { ...x.raspunsuri, [i + 1]: v } })), []);
  const seteazaDate = <K extends keyof DateEvaluare>(k: K, v: DateEvaluare[K]) => setS((x) => ({ ...x, date: { ...x.date, [k]: v } }));
  const mergiLa = (faza: Faza) => { setS((x) => ({ ...x, faza })); window.scrollTo({ top: 0 }); };

  const corecteazaAutomat = () => {
    const punctaje: Record<number, Punctaj> = {};
    for (const x of itemi) punctaje[x.nr] = verificaRaspuns(x.ex.raspuns, deVerificat(x.ex, s.raspunsuri[x.nr])) ? 1 : 0;
    setS((y) => ({ ...y, punctaje, faza: "verificare", peHartie: false }));
    window.scrollTo({ top: 0 });
  };
  const introducDeLaHartie = () => {
    const punctaje: Record<number, Punctaj> = {};
    for (const x of itemi) punctaje[x.nr] = 0;
    setS((y) => ({ ...y, raspunsuri: {}, punctaje, faza: "verificare", peHartie: true }));
    window.scrollTo({ top: 0 });
  };
  const hartie = (mod: string) => `/profesor/evaluare-initiala/${clasa}/hartie?varianta=${s.date.varianta}&mod=${mod}`;
  const evaluareNoua = () => {
    try { sessionStorage.removeItem(cheie); } catch {}
    setS({ faza: "date", date: { copil: "", data: azi(), trainer: s.date.trainer, varianta: 1 }, raspunsuri: {}, punctaje: {}, curent: 0 });
  };

  const nrRaspunse = itemi.filter((x) => s.raspunsuri[x.nr] !== undefined && s.raspunsuri[x.nr] !== "").length;
  const antet = (
    <header className="rounded-3xl bg-mov p-6 text-white shadow-lg print:hidden">
      <nav className="mb-2 text-sm opacity-90"><Link href="/profesor" className="underline">Profesor</Link> › <Link href="/profesor/evaluare-initiala" className="underline">Evaluare inițială</Link></nav>
      <h1 className="text-2xl font-bold sm:text-3xl">Evaluare inițială · {harta.nume}</h1>
      <p className="mt-1 opacity-95">{harta.abilitati.length} abilități · {itemi.length} itemi · aproximativ {harta.minute} de minute · potrivită pentru {harta.potrivita}</p>
    </header>
  );

  if (!incarcat) return <p className="p-8 text-center">Se încarcă evaluarea…</p>;

  // ── 1. DATELE EVALUĂRII + HARTA ITEMILOR ──
  if (s.faza === "date") {
    let nr = 0;
    return (
      <main className="mx-auto max-w-4xl px-4 py-6">
        {antet}
        <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-mov/15">
          <h2 className="text-xl font-bold text-mov">Datele evaluării</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="font-semibold">Numele copilului
              <input value={s.date.copil} onChange={(e) => seteazaDate("copil", e.target.value)} className="mt-1 block w-full rounded-xl border-2 border-mov/30 px-3 py-2" />
            </label>
            <label className="font-semibold">Trainer
              <input value={s.date.trainer} onChange={(e) => { seteazaDate("trainer", e.target.value); try { localStorage.setItem(CHEIE_TRAINER, e.target.value); } catch {} }} className="mt-1 block w-full rounded-xl border-2 border-mov/30 px-3 py-2" />
            </label>
            <label className="font-semibold">Data
              <input value={s.date.data} onChange={(e) => seteazaDate("data", e.target.value)} className="mt-1 block w-full rounded-xl border-2 border-mov/30 px-3 py-2" />
            </label>
            <fieldset>
              <legend className="font-semibold">Varianta testului</legend>
              <div className="mt-1 flex gap-2">
                {[1, 2, 3].map((v) => (
                  <button key={v} onClick={() => setS((x) => ({ ...x, date: { ...x.date, varianta: v }, raspunsuri: {}, punctaje: {} }))} aria-pressed={s.date.varianta === v}
                    className={`h-11 w-11 rounded-full font-bold ${s.date.varianta === v ? "bg-mov text-white" : "bg-mov-deschis text-mov"}`}>{v}</button>
                ))}
              </div>
              <p className="mt-1 text-sm text-gray-600">Folosiți altă variantă la reevaluarea de la ședința 12.</p>
            </fieldset>
          </div>
          <p className="mt-4 rounded-2xl bg-galben-deschis p-3 text-sm">Copilul rezolvă o întrebare pe ecran, fără ajutor. La clasa I, trainerul citește enunțurile cu voce tare. La final, platforma corectează automat, iar trainerul poate acorda 0,5 p unde metoda e corectă, dar calculul greșit.</p>
          <div className="mt-4 text-center">
            <button onClick={() => mergiLa("test")} disabled={!s.date.copil.trim()} className="rounded-2xl bg-verde px-8 py-4 text-xl font-bold text-white shadow-lg disabled:opacity-40">Începe testul ▶</button>
            {!s.date.copil.trim() && <p className="mt-1 text-sm text-gray-600">Scrieți întâi numele copilului.</p>}
          </div>
        </section>

        <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-mov/15">
          <h2 className="text-xl font-bold text-mov">Pe hârtie</h2>
          <p className="text-sm text-gray-600">Tipăriți testul pentru copil și baremul cu foaia de punctaj. Varianta {s.date.varianta} are aceleași întrebări, cu aceleași numere, ca pe ecran.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={hartie("fisa")} target="_blank" className="rounded-2xl bg-mov px-4 py-2 font-bold text-white shadow">📄 Fișa copilului</Link>
            <Link href={hartie("barem")} target="_blank" className="rounded-2xl bg-mov-deschis px-4 py-2 font-bold text-mov shadow-sm">🔑 Barem + foaia de punctaj</Link>
            <Link href={hartie("ambele")} target="_blank" className="rounded-2xl bg-mov-deschis px-4 py-2 font-bold text-mov shadow-sm">📚 Amândouă</Link>
          </div>
          <div className="mt-4 border-t border-mov/10 pt-4">
            <button onClick={introducDeLaHartie} disabled={!s.date.copil.trim()} className="rounded-2xl bg-verde px-5 py-3 font-bold text-white shadow disabled:opacity-40">✍️ Copilul a lucrat pe hârtie: introduc punctajele</button>
            <p className="mt-1 text-sm text-gray-600">Treceți punctajele de pe foaie (1, ½, 0) și generați aceeași diagramă de diagnostic.</p>
          </div>
        </section>

        <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-mov/15">
          <h2 className="text-xl font-bold text-mov">Harta itemilor (pentru trainer)</h2>
          <p className="text-sm text-gray-600">{harta.program}. Fiecare item verifică o singură abilitate, la un nivel MEM: B = De bază, C = Consolidat, A = Avansat.</p>
          <table className="mt-3 w-full text-left text-sm">
            <thead><tr className="text-gray-600"><th className="py-1">Cod</th><th>Abilitate</th><th>Itemi (nivel)</th></tr></thead>
            <tbody>
              {abilitatiOrdonate(harta).map((ab) => (
                <tr key={ab.cod} className="border-t border-mov/10 align-top">
                  <td className="py-1.5 pr-2 font-bold text-mov">{ab.cod}</td>
                  <td className="py-1.5 pr-2">{DOMENII[ab.domeniu].nume} · {ab.titlu}{ab.bonus ? " · bonus" : ""}</td>
                  <td className="py-1.5">{ab.itemi.map((it) => `${++nr} (${it.nivel})`).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    );
  }

  // ── 2. COPILUL REZOLVĂ ──
  if (s.faza === "test") {
    const x = itemi[s.curent];
    return (
      <main className="zona-elev mx-auto max-w-4xl px-4 py-6 font-nunito">
        <div className="flex items-center justify-between text-sm font-semibold text-gray-600">
          <span>{s.date.copil} · {harta.nume}</span>
          <span>Întrebarea {s.curent + 1} din {itemi.length}</span>
        </div>
        <div className="mt-1 h-3 overflow-hidden rounded-full bg-mov-deschis" role="progressbar" aria-valuemin={0} aria-valuemax={itemi.length} aria-valuenow={nrRaspunse} aria-label="Întrebări la care ai răspuns">
          <div className="h-full rounded-full bg-mov transition-all" style={{ width: `${(nrRaspunse / Math.max(1, itemi.length)) * 100}%` }} />
        </div>
        <ol className="mt-4" start={s.curent + 1}>
          {x && <ItemTest key={`${s.date.varianta}-${s.curent}`} nr={s.curent + 1} item={deGenerat(x)} valoare={s.raspunsuri[x.nr]} pune={pune} corectat={false} corect={false} barem={false} />}
        </ol>
        <div className="mt-5 flex items-center justify-between gap-3">
          <button onClick={() => setS((y) => ({ ...y, curent: Math.max(0, y.curent - 1) }))} disabled={s.curent === 0} className="h-tinta rounded-2xl bg-hartie px-5 font-bold text-mov shadow disabled:opacity-40">← Înapoi</button>
          {s.curent < itemi.length - 1 ? (
            <button onClick={() => setS((y) => ({ ...y, curent: y.curent + 1 }))} className="h-tinta rounded-2xl bg-mov px-6 text-lg font-bold text-white shadow">Următoarea →</button>
          ) : (
            <button onClick={corecteazaAutomat} className="h-tinta rounded-2xl bg-verde px-6 text-lg font-bold text-white shadow-lg">Am terminat ✔</button>
          )}
        </div>
        <nav className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Sari la întrebare">
          {itemi.map((it, i) => {
            const raspuns = s.raspunsuri[it.nr] !== undefined && s.raspunsuri[it.nr] !== "";
            return (
              <button key={i} onClick={() => setS((y) => ({ ...y, curent: i }))} aria-current={i === s.curent} aria-label={`Întrebarea ${i + 1}${raspuns ? ", cu răspuns" : ""}`}
                className={`h-10 w-10 rounded-full text-sm font-bold ${i === s.curent ? "bg-mov text-white ring-4 ring-galben" : raspuns ? "bg-mov/70 text-white" : "bg-white text-mov ring-1 ring-mov/30"}`}>{i + 1}</button>
            );
          })}
        </nav>
        <p className="mt-3 text-center text-sm text-gray-600">Ai răspuns la {nrRaspunse} din {itemi.length}. Dacă nu știi o întrebare, treci mai departe.</p>
        <div className="mt-2 text-center">
          <button onClick={corecteazaAutomat} className="text-sm font-semibold text-gray-500 underline">Trainer: încheie testul acum</button>
        </div>
      </main>
    );
  }

  // ── 3. TRAINERUL VERIFICĂ (0,5 p) ──
  if (s.faza === "verificare") {
    const BUTOANE: { v: Punctaj; t: string; stil: string; activ: string }[] = [
      { v: 1, t: "1", stil: "text-verde ring-verde/40", activ: "bg-verde text-white" },
      { v: 0.5, t: "½", stil: "text-[#8a6d00] ring-galben", activ: "bg-galben text-cerneala" },
      { v: 0, t: "0", stil: "text-rosu ring-rosu/40", activ: "bg-rosu text-white" },
    ];
    return (
      <main className="mx-auto max-w-4xl px-4 py-6">
        {antet}
        {s.peHartie ? (
          <p className="mt-4 rounded-2xl bg-mov-deschis/60 p-4">Introduceți punctajele de pe foaia de punctaj (varianta <b>{s.date.varianta}</b>): 1 = corect, ½ = metodă corectă cu greșeală de calcul, 0 = greșit. Acum: <b>{raport.obtinut.toLocaleString("ro-RO")} din {raport.maxim} puncte ({raport.procent}%)</b>.</p>
        ) : <p className="mt-4 rounded-2xl bg-mov-deschis/60 p-4">Platforma a corectat automat: <b>{raport.obtinut.toLocaleString("ro-RO")} din {raport.maxim} puncte ({raport.procent}%)</b>. Verificați itemii greșiți: dacă metoda e corectă și doar calculul e greșit, acordați ½.</p>}
        <ol className="mt-4 space-y-2">
          {itemi.map((x) => {
            const p = s.punctaje[x.nr] ?? 0;
            return (
              <li key={x.nr} className={`flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ${p === 1 ? "ring-verde/30" : p === 0.5 ? "ring-galben" : "ring-rosu/30"}`}>
                <span className="w-8 font-bold text-mov">{x.nr}.</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-gray-500">{x.cod} · {NUME_NIVEL[x.nivel]}{x.bonus ? " · bonus" : ""}</span>
                  <span className="block font-semibold">{x.ex.enunt}</span>
                  <span className="block text-sm text-gray-700">{s.peHartie ? "" : <>Copilul: <b>{arata(s.raspunsuri[x.nr])}</b> · </>}Corect: <b>{raspunsPentruCopil(x.ex)}</b></span>
                </span>
                <span className="flex gap-2" role="group" aria-label={`Punctaj itemul ${x.nr}`}>
                  {BUTOANE.map((bt) => (
                    <button key={bt.t} onClick={() => setS((y) => ({ ...y, punctaje: { ...y.punctaje, [x.nr]: bt.v } }))} aria-pressed={p === bt.v}
                      className={`h-11 w-11 rounded-xl text-lg font-bold ring-2 ${p === bt.v ? bt.activ : `bg-hartie ${bt.stil}`}`} aria-label={`${bt.t} puncte`}>{bt.t}</button>
                  ))}
                </span>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={() => mergiLa(s.peHartie ? "date" : "test")} className="rounded-2xl bg-hartie px-5 py-3 font-bold text-mov shadow">{s.peHartie ? "← Înapoi la date" : "← Înapoi la test"}</button>
          <button onClick={() => mergiLa("raport")} className="rounded-2xl bg-verde px-8 py-3 text-xl font-bold text-white shadow-lg">Generează diagrama ▶</button>
        </div>
      </main>
    );
  }

  // ── 4. DIAGRAMA PENTRU PĂRINTE ──
  return (
    <main className="mx-auto max-w-4xl px-4 py-6 print:max-w-none print:p-0">
      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl bg-galben-deschis p-4 print:hidden">
        <button onClick={() => window.print()} className="rounded-2xl bg-mov px-5 py-2 text-lg font-bold text-white shadow">Tipărește / PDF 🖨️</button>
        <label className="flex items-center gap-2 font-semibold">
          <input type="checkbox" checked={cuInterpretare} onChange={(e) => setCuInterpretare(e.target.checked)} className="h-5 w-5" />
          Interpretarea pe fiecare abilitate
        </label>
        <button onClick={() => mergiLa("verificare")} className="rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-mov ring-1 ring-mov/30">← Modifică punctajele</button>
        <button onClick={evaluareNoua} className="ml-auto rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-mov ring-1 ring-mov/30">Evaluare nouă</button>
      </div>
      <DiagramaDiagnostic harta={harta} raport={raport} date={s.date} cuInterpretare={cuInterpretare} />
    </main>
  );
}
