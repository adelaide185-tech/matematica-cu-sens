"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { continutClasa, testDin, type ClasaInvata, type ContinutClasa } from "@/continut/clase";
import type { Test } from "@/domeniu/test";
import { genereazaTest, type ItemGenerat } from "@/servicii/generare";
import { VizualExercitiu, areIntrareProprie } from "@/antrenament/mecanici/Mecanici";
import { raspunsPentruCopil, verificaRaspuns, type Exercitiu } from "@/antrenament/tipuri";
import { calificativ, descriptori, NUME_CALIFICATIV } from "@/motor/barem";
import type { NivelElev } from "@/domeniu/niveluri";
import { ItemHartie } from "./PeHartie";

type Mod = "aplicatie" | "hartie" | "corectare";

const NIVELURI: { id: NivelElev; nume: string; text: string; culoare: string }[] = [
  { id: "start", nume: "Start", text: "Exerciții de bază, pas cu pas.", culoare: "#2e9e5b" },
  { id: "antrenament", nume: "Antrenament", text: "Exerciții obișnuite, ca la clasă.", culoare: "#2f6fd1" },
  { id: "campion", nume: "Campion", text: "Provocări pentru cei siguri pe ei.", culoare: "#6a59a7" },
];
const JOC = ["usor", "mediu", "provocare"] as const;

export function intrareProprie(ex: Exercitiu) {
  const t = ex.raspuns.tip;
  return t === "construit" || t === "ordine" || t === "multime" || areIntrareProprie(ex.mecanica);
}

/** Valoarea scrisă de copil, transformată în ce așteaptă verificaRaspuns. */
export function deVerificat(ex: Exercitiu, v: unknown): unknown {
  const r = ex.raspuns;
  if (r.tip === "campuri") return Array.isArray(v) ? v.map((x) => (x === "" || x == null ? NaN : Number(x))) : [];
  if (r.tip === "numar" && !intrareProprie(ex)) return v === "" || v == null ? NaN : Number(String(v).trim());
  return v;
}

export function RulareTest({ clasa, id }: { clasa: ClasaInvata; id: string }) {
  const C = continutClasa(clasa);
  const n = clasa;
  const test = testDin(C, id)!;
  const q = useSearchParams();
  const router = useRouter();
  const barem = q.get("barem") === "1";
  const modQ = q.get("mod");
  const mod: Mod | null = barem ? "hartie" : modQ === "aplicatie" || modQ === "hartie" || modQ === "corectare" ? modQ : null;
  const cuBarem = q.get("cubarem") === "1";
  const varianta = Math.min(3, Math.max(1, Number(q.get("v")) || 1));
  const nivelQ = q.get("nivel") as NivelElev | null;
  const baza = test.cuNivel ? (nivelQ ? Math.max(0, NIVELURI.findIndex((n) => n.id === nivelQ)) : null) : null;

  const seteaza = (p: Record<string, string | null>) => {
    const u = new URLSearchParams(q.toString());
    for (const [k, v] of Object.entries(p)) { if (v === null) u.delete(k); else u.set(k, v); }
    router.replace(`?${u.toString()}`, { scroll: false });
  };

  const itemi = useMemo(() => (test.cuNivel && baza === null ? [] : genereazaTest(test, varianta, baza)), [test, varianta, baza]);
  const [raspunsuri, setRaspunsuri] = useState<Record<number, unknown>>({});
  const [corectat, setCorectat] = useState(false);
  const [curent, setCurent] = useState(0);
  /** la „corectez o lucrare pe hârtie”: profesorul bifează ✔ / ✘ */
  const [bife, setBife] = useState<Record<number, boolean>>({});
  const reset = () => { setRaspunsuri({}); setCorectat(false); setCurent(0); setBife({}); };
  const pune = useCallback((i: number, v: unknown) => setRaspunsuri((r) => ({ ...r, [i]: v })), []);

  const maxim = itemi.reduce((s, x) => s + x.puncte, 0);
  const corecte = itemi.map((x, i) => corectat && (mod === "corectare" ? bife[i] === true : verificaRaspuns(x.ex.raspuns, deVerificat(x.ex, raspunsuri[i]))));
  const obtinut = itemi.reduce((s, x, i) => s + (corecte[i] ? x.puncte : 0), 0);
  const procent = maxim ? Math.round((obtinut / maxim) * 100) : 0;
  const nrRaspunse = itemi.filter((_, i) => raspunsuri[i] !== undefined && raspunsuri[i] !== "").length;

  const antet = (
    <header className="rounded-3xl bg-mov p-6 text-white shadow-lg print:bg-white print:p-0 print:text-black print:shadow-none">
      <nav className="mb-2 text-sm opacity-90 print:hidden"><Link href="/" className="underline">Acasă</Link> › <Link href={`/invata/${n}`} className="underline">{C.nume}</Link> › <Link href={`/invata/${n}/teste`} className="underline">Teste și evaluări</Link></nav>
      <h1 className="text-2xl font-bold sm:text-3xl">{test.titlu}{barem && " · BAREM"}</h1>
      <p className="mt-1 opacity-95">{test.descriere}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm print:hidden">
        <span className="font-semibold">Varianta:</span>
        {[1, 2, 3].map((v) => (
          <button key={v} onClick={() => { reset(); seteaza({ v: String(v) }); }}
            className={`h-9 w-9 rounded-full font-bold ${v === varianta ? "bg-white text-mov" : "bg-white/20"}`} aria-pressed={v === varianta}>{v}</button>
        ))}
        {test.cuNivel && baza !== null && (
          <button onClick={() => { reset(); seteaza({ nivel: null }); }} className="ml-2 rounded-xl bg-white/20 px-3 py-1 font-semibold">
            Nivel: {NIVELURI[baza].nume} · schimbă
          </button>
        )}
        <span className="ml-auto">⏱ aprox. {test.minute} min{maxim > 0 ? ` · ${maxim} puncte` : ""}</span>
      </div>
      <p className="mt-1 hidden text-sm print:block">Varianta {varianta}{baza !== null ? ` · nivel ${NIVELURI[baza].nume}` : ""} · Nume: ______________________ · Data: __________</p>
    </header>
  );

  const MODURI: { id: Mod; icon: string; titlu: string; text: string }[] = [
    { id: "aplicatie", icon: "📱", titlu: "Rezolv în aplicație", text: "O întrebare pe ecran, corectare pe loc, rezultatul la final." },
    { id: "hartie", icon: "📄", titlu: "Pe hârtie", text: "Foaia de test gata de tipărit (A4), cu baremul la final, dacă vreți." },
    { id: "corectare", icon: "✅", titlu: "Corectez o lucrare", text: "Pentru profesor/părinte: bifați ce e corect pe foaie și aflați calificativul." },
  ];

  if ((test.cuNivel && baza === null) || mod === null) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-6">
        {antet}
        {test.cuNivel && (
          <>
            <h2 className="mt-8 text-2xl font-bold text-mov">1. Alege nivelul</h2>
            <p className="text-gray-700">Nu știi ce să alegi? <Link href={`/invata/${n}/teste/diagnostic`} className="font-semibold text-mov underline">Fă întâi testul „Află-ți nivelul”</Link>.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {NIVELURI.map((n, k) => (
                <button key={n.id} onClick={() => seteaza({ nivel: n.id })} aria-pressed={baza === k}
                  className={`rounded-3xl p-5 text-left text-white shadow-md transition hover:scale-[1.02] ${baza === k ? "ring-4 ring-galben" : baza !== null ? "opacity-60" : ""}`} style={{ background: n.culoare }}>
                  <div className="text-2xl font-bold">{n.id === "campion" ? "★ " : ""}{n.nume}{baza === k ? " ✔" : ""}</div>
                  <div className="mt-1 opacity-95">{n.text}</div>
                </button>
              ))}
            </div>
          </>
        )}
        {(!test.cuNivel || baza !== null) && (
          <>
            <h2 className="mt-8 text-2xl font-bold text-mov">{test.cuNivel ? "2. " : ""}Cum lucrăm?</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {MODURI.map((m) => (
                <button key={m.id} onClick={() => { reset(); seteaza({ mod: m.id }); }}
                  className="rounded-3xl bg-hartie p-5 text-left shadow-md ring-2 ring-mov/15 transition hover:-translate-y-1 hover:ring-mov">
                  <div className="text-4xl" aria-hidden>{m.icon}</div>
                  <div className="mt-2 text-xl font-bold text-mov">{m.titlu}</div>
                  <div className="mt-1 text-gray-700">{m.text}</div>
                </button>
              ))}
            </div>
          </>
        )}
      </main>
    );
  }

  const schimbaMod = (
    <div className="mt-3 flex flex-wrap items-center justify-end gap-2 print:hidden">
      {MODURI.filter((m) => m.id !== mod || barem).map((m) => (
        <button key={m.id} onClick={() => { reset(); seteaza({ mod: m.id, barem: null }); }} className="rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-mov ring-1 ring-mov/30">{m.icon} {m.titlu}</button>
      ))}
      {!barem && <button onClick={() => seteaza({ barem: "1" })} className="rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-mov ring-1 ring-mov/30">🔑 Barem (profesor)</button>}
    </div>
  );

  const tabelDescriptori = (
    <section className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-mov/20 break-inside-avoid">
      <h2 className="text-xl font-bold text-mov">Descriptori de performanță ({maxim} puncte)</h2>
      <ul className="mt-2 grid gap-2 sm:grid-cols-4 print:grid-cols-4">
        {descriptori(2, maxim, test.praguri).map((d) => (
          <li key={d.eticheta} className="rounded-xl bg-mov-deschis/50 p-3"><b>{d.eticheta}</b> · {NUME_CALIFICATIV[d.eticheta as keyof typeof NUME_CALIFICATIV]}<br />{d.text}</li>
        ))}
      </ul>
      {test.tip === "diagnostic" ? (
        <p className="mt-3 text-sm text-gray-600">La diagnostic contează nivelul pe capitol: câte întrebări sunt corecte <b>la rând</b>, de la prima. 0 = de reluat, 1 = Start, 2 = Antrenament, 3 = Campion. Rezultatul complet îl obțineți cu „Corectez o lucrare”.</p>
      ) : (
        <p className="mt-3 text-sm text-gray-600">Itemii se notează integral (răspuns corect = punctajul itemului). La problemele de 2–3 puncte se poate acorda punctaj parțial pentru plan și calcul corect.</p>
      )}
    </section>
  );

  // ── PE HÂRTIE (și baremul) ──
  if (mod === "hartie") {
    const listaHartie = (cuRaspuns: boolean) => test.sectiuni.map((s, si) => (
      <section key={si} className="mt-5">
        <h2 className="border-b-2 border-gray-400 pb-1 text-lg font-bold">{s.titlu}</h2>
        <ol>{itemi.map((x, i) => (x.sectiune !== si ? null : <ItemHartie key={i} nr={i + 1} item={x} barem={cuRaspuns} />))}</ol>
      </section>
    ));
    return (
      <main className="mx-auto max-w-4xl px-4 py-6 print:max-w-none print:px-0 print:py-0">
        <div className="print:hidden">{antet}</div>
        {schimbaMod}
        <div className="mt-3 flex flex-wrap items-center gap-4 rounded-2xl bg-galben-deschis p-4 print:hidden">
          <button onClick={() => window.print()} className="rounded-2xl bg-mov px-5 py-2 text-lg font-bold text-white shadow">Tipărește 🖨️</button>
          {!barem && (
            <label className="flex items-center gap-2 font-semibold">
              <input type="checkbox" checked={cuBarem} onChange={(e) => seteaza({ cubarem: e.target.checked ? "1" : null })} className="h-5 w-5" />
              Adaugă baremul pe pagină separată (pentru profesor)
            </label>
          )}
          <span className="text-sm text-gray-700">Aceeași variantă are aceleași întrebări și în aplicație.</span>
        </div>

        <article className="mt-6 rounded-2xl bg-white p-6 shadow print:mt-0 print:rounded-none print:p-0 print:shadow-none">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b-2 border-gray-800 pb-2">
            <div>
              <div className="text-sm">Matematică cu Sens · {C.nume}</div>
              <h1 className="text-xl font-bold">{test.titlu}{barem ? " · BAREM" : ""}</h1>
              <div className="text-sm">Varianta {varianta}{baza !== null ? ` · nivel ${NIVELURI[baza].nume}` : ""} · {maxim} puncte · {test.minute} minute</div>
            </div>
            {!barem && <div className="space-y-1 text-sm"><div>Nume: ______________________</div><div>Data: _____________ Calificativ: _____</div></div>}
          </div>
          {listaHartie(barem)}
          {barem && tabelDescriptori}
          {!barem && cuBarem && (
            <div className="mt-10 border-t-4 border-dashed border-gray-300 pt-6 print:mt-0 print:break-before-page print:border-0 print:pt-0">
              <h1 className="text-xl font-bold">BAREM · {test.titlu} · varianta {varianta}{baza !== null ? ` · ${NIVELURI[baza].nume}` : ""}</h1>
              {listaHartie(true)}
              {tabelDescriptori}
            </div>
          )}
        </article>
      </main>
    );
  }

  // ── CORECTEZ O LUCRARE PE HÂRTIE ──
  if (mod === "corectare") {
    const bifate = Object.keys(bife).length;
    return (
      <main className="mx-auto max-w-4xl px-4 py-6">
        {antet}
        {schimbaMod}
        <p className="mt-4 rounded-2xl bg-mov-deschis/50 p-4">Alegeți aceeași variantă{baza !== null ? " și același nivel" : ""} ca pe foaie. Pentru fiecare întrebare apăsați <b>✔</b> dacă elevul a răspuns corect, <b>✘</b> dacă nu.</p>
        {corectat && <Rezultat C={C} test={test} itemi={itemi} corecte={corecte} obtinut={obtinut} maxim={maxim} procent={procent} />}
        <ol className="mt-4 space-y-2">
          {itemi.map((x, i) => (
            <li key={i} className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-mov/10">
              <span className="w-7 font-bold text-mov">{i + 1}.</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{x.ex.enunt}</span>
                <span className="block text-sm text-gray-600">Răspuns corect: <b>{raspunsPentruCopil(x.ex)}</b> · {x.puncte} p</span>
              </span>
              <span className="flex gap-2">
                <button onClick={() => { setBife((b) => ({ ...b, [i]: true })); setCorectat(false); }} aria-pressed={bife[i] === true}
                  className={`h-12 w-12 rounded-xl text-xl font-bold ${bife[i] === true ? "bg-verde text-white" : "bg-hartie text-verde ring-2 ring-verde/40"}`} aria-label={`Întrebarea ${i + 1} corectă`}>✔</button>
                <button onClick={() => { setBife((b) => ({ ...b, [i]: false })); setCorectat(false); }} aria-pressed={bife[i] === false}
                  className={`h-12 w-12 rounded-xl text-xl font-bold ${bife[i] === false ? "bg-red-500 text-white" : "bg-hartie text-red-500 ring-2 ring-red-200"}`} aria-label={`Întrebarea ${i + 1} greșită`}>✘</button>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col items-center gap-2">
          <p className="text-gray-600">Ați bifat {bifate} din {itemi.length}.</p>
          <button onClick={() => { setCorectat(true); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-2xl bg-verde px-8 py-4 text-xl font-bold text-white shadow-lg">Calculează rezultatul</button>
        </div>
      </main>
    );
  }

  // ── ÎN APLICAȚIE: o întrebare pe ecran ──
  const x = itemi[curent];
  const sectiune = x ? test.sectiuni[x.sectiune].titlu : "";
  return (
    <main className="mx-auto max-w-4xl px-4 py-6">
      {antet}
      {schimbaMod}
      {corectat ? (
        <>
          <Rezultat C={C} test={test} itemi={itemi} corecte={corecte} obtinut={obtinut} maxim={maxim} procent={procent} />
          <h2 className="mt-8 text-xl font-bold text-mov">Hai să vedem fiecare întrebare</h2>
          <ol className="mt-3 space-y-4">
            {itemi.map((it, i) => (
              <ItemTest key={`${varianta}-${baza}-${i}`} nr={i + 1} item={it} valoare={raspunsuri[i]} pune={pune} corectat corect={corecte[i]} barem={false} />
            ))}
          </ol>
          <div className="mt-8 text-center">
            <button onClick={() => { reset(); seteaza({ v: String((varianta % 3) + 1) }); window.scrollTo({ top: 0 }); }}
              className="rounded-2xl bg-mov px-6 py-3 text-lg font-bold text-white shadow">Încearcă altă variantă ↻</button>
          </div>
        </>
      ) : (
        <>
          <div className="mt-5">
            <div className="flex items-center justify-between text-sm font-semibold text-gray-600">
              <span>{sectiune}</span>
              <span>Întrebarea {curent + 1} din {itemi.length}</span>
            </div>
            <div className="mt-1 h-3 overflow-hidden rounded-full bg-mov-deschis" role="progressbar" aria-valuemin={0} aria-valuemax={itemi.length} aria-valuenow={nrRaspunse}>
              <div className="h-full rounded-full bg-mov transition-all" style={{ width: `${(nrRaspunse / Math.max(1, itemi.length)) * 100}%` }} />
            </div>
          </div>
          <ol className="mt-4" start={curent + 1}>
            {x && <ItemTest key={`${varianta}-${baza}-${curent}`} nr={curent + 1} item={x} valoare={raspunsuri[curent]} pune={pune} corectat={false} corect={false} barem={false} />}
          </ol>
          <div className="mt-5 flex items-center justify-between gap-3">
            <button onClick={() => setCurent((c) => Math.max(0, c - 1))} disabled={curent === 0} className="rounded-2xl bg-hartie px-5 py-3 font-bold text-mov shadow disabled:opacity-40">← Înapoi</button>
            {curent < itemi.length - 1 ? (
              <button onClick={() => setCurent((c) => c + 1)} className="rounded-2xl bg-mov px-6 py-3 text-lg font-bold text-white shadow">Următoarea →</button>
            ) : (
              <button onClick={() => { setCorectat(true); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-2xl bg-verde px-6 py-3 text-lg font-bold text-white shadow-lg">Am terminat · Verifică ✔</button>
            )}
          </div>
          <nav className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Sari la întrebare">
            {itemi.map((_, i) => {
              const raspuns = raspunsuri[i] !== undefined && raspunsuri[i] !== "";
              return (
                <button key={i} onClick={() => setCurent(i)} aria-current={i === curent}
                  className={`h-10 w-10 rounded-full text-sm font-bold ${i === curent ? "bg-mov text-white ring-4 ring-galben" : raspuns ? "bg-mov/70 text-white" : "bg-white text-mov ring-1 ring-mov/30"}`}>{i + 1}</button>
              );
            })}
          </nav>
          <p className="mt-3 text-center text-sm text-gray-600">Ai răspuns la {nrRaspunse} din {itemi.length}. Poți reveni la orice întrebare înainte să verifici.</p>
          {nrRaspunse > 0 && curent < itemi.length - 1 && (
            <div className="mt-2 text-center">
              <button onClick={() => { setCorectat(true); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-sm font-semibold text-verde underline">Am terminat mai devreme · verifică</button>
            </div>
          )}
        </>
      )}
    </main>
  );
}

export function ItemTest({ nr, item, valoare, pune, corectat, corect, barem }: {
  nr: number; item: ItemGenerat; valoare: unknown; pune: (i: number, v: unknown) => void; corectat: boolean; corect: boolean; barem: boolean;
}) {
  const { ex } = item;
  const i = nr - 1;
  const r = ex.raspuns;
  const proprie = intrareProprie(ex);
  const onValoare = useCallback((v: unknown) => { if (proprie) pune(i, v); }, [i, pune, proprie]);
  const blocat = corectat || barem;
  const inel = corectat ? (corect ? "ring-2 ring-verde" : "ring-2 ring-red-300") : "ring-1 ring-mov/10";

  return (
    <li className={`rounded-2xl bg-white p-4 shadow-sm break-inside-avoid ${inel}`}>
      <div className="flex items-start gap-2">
        <span className="font-bold text-mov">{nr}.</span>
        <span className="flex-1 text-lg font-semibold">{ex.enunt}</span>
        <span className="shrink-0 text-sm text-gray-500">{item.puncte} p{item.nivel === "campion" ? " ★" : ""}</span>
      </div>
      {ex.mecanica.tip !== "expresie" && (
        <div className={`mt-3 ${blocat && proprie ? "pointer-events-none" : ""}`}>
          <VizualExercitiu m={ex.mecanica} indiciu={0} onValoare={blocat ? undefined : onValoare} rezolvat={blocat} />
        </div>
      )}
      {!barem && !proprie && (
        <div className="mt-3">
          {r.tip === "optiune" ? (
            <div className="flex flex-wrap gap-2">
              {r.optiuni.map((o) => (
                <button key={o} disabled={blocat} onClick={() => pune(i, o)}
                  className={`min-w-14 rounded-xl px-4 py-2 text-lg font-bold ring-2 ${valoare === o ? "bg-mov text-white ring-mov" : "bg-hartie text-mov-inchis ring-mov/20"}`}>{o}</button>
              ))}
            </div>
          ) : r.tip === "campuri" ? (
            <div className="flex flex-wrap gap-3">
              {r.etichete.map((e, k) => (
                <label key={k} className="flex items-center gap-2 font-semibold">
                  {e}
                  <input inputMode="numeric" disabled={blocat} value={String((valoare as string[] | undefined)?.[k] ?? "")}
                    onChange={(ev) => { const a = [...((valoare as string[] | undefined) ?? r.valori.map(() => ""))]; a[k] = ev.target.value.replace(/[^\d]/g, ""); pune(i, a); }}
                    className="w-20 rounded-xl border-2 border-mov/30 px-2 py-1 text-center text-xl font-bold" aria-label={e} />
                </label>
              ))}
            </div>
          ) : (
            <label className="flex items-center gap-2 font-semibold">
              Răspuns:
              <input inputMode={r.tip === "zecimal" ? "decimal" : "numeric"} disabled={blocat} value={String(valoare ?? "")}
                onChange={(ev) => pune(i, ev.target.value.replace(r.tip === "zecimal" ? /[^\d.,]/g : /[^\d]/g, ""))}
                className="w-28 rounded-xl border-2 border-mov/30 px-2 py-1 text-center text-xl font-bold print:border-0 print:border-b-2" aria-label={`Răspunsul la întrebarea ${nr}`} />
            </label>
          )}
        </div>
      )}
      {!barem && proprie && !blocat && <p className="mt-2 text-sm text-gray-500">Răspunde direct pe desen.</p>}
      {(barem || (corectat && !corect)) && (
        <div className={`mt-3 rounded-xl p-3 text-sm ${barem ? "bg-galben-deschis" : "bg-red-50"}`}>
          <b>Răspuns corect: {raspunsPentruCopil(ex)}</b>
          <div className="mt-1 text-gray-700">{ex.indicii[ex.indicii.length - 1]}</div>
        </div>
      )}
      {corectat && corect && <p className="mt-2 font-bold text-verde">✔ Corect! +{item.puncte} p</p>}
    </li>
  );
}

function Rezultat({ C, test, itemi, corecte, obtinut, maxim, procent }: {
  C: ContinutClasa; test: Test; itemi: ItemGenerat[]; corecte: boolean[]; obtinut: number; maxim: number; procent: number;
}) {
  const capitole = C.curriculum.capitole;
  const n = C.clasa;
  const cal = calificativ(procent, test.praguri);

  if (test.tip === "diagnostic") {
    const randuri = test.sectiuni.map((s, si) => {
      const idx = itemi.map((x, i) => (x.sectiune === si ? i : -1)).filter((i) => i >= 0);
      let nivel = 0;
      for (const i of idx) { if (corecte[i]) nivel++; else break; }
      const capId = s.itemi[0]?.capitol ?? "";
      const cap = capitole.find((c) => c.id === capId);
      const subiecte = [...new Set(C.subiecteCapitol[capId]?.subiecte ?? [])].join(",");
      const exerseaza = JOC[Math.min(2, nivel === 0 ? 0 : nivel === 3 ? 2 : nivel)];
      return { titlu: s.titlu, nivel, cap, subiecte, exerseaza };
    });
    const ETICHETA = ["De reluat", "Start", "Antrenament", "★ Campion"];
    const CUL = ["#d9534f", "#2e9e5b", "#2f6fd1", "#6a59a7"];
    return (
      <section className="mt-6 rounded-3xl bg-hartie p-5 shadow-md ring-2 ring-mov/20">
        <h2 className="text-2xl font-bold text-mov">🧭 Nivelul tău pe fiecare capitol</h2>
        <p className="mt-1 text-gray-700">Ai răspuns corect la {obtinut} din {maxim} întrebări. Nivelul = câte întrebări ai rezolvat la rând, de la ușor la greu.</p>
        <table className="mt-4 w-full text-left">
          <thead><tr className="text-sm text-gray-600"><th className="py-1">Capitol</th><th>Nivel</th><th className="print:hidden">Ce faci acum</th></tr></thead>
          <tbody>
            {randuri.map((r) => (
              <tr key={r.titlu} className="border-t border-mov/10">
                <td className="py-2 font-semibold">{r.cap?.icon} {r.titlu}</td>
                <td><span className="rounded-full px-3 py-1 text-sm font-bold text-white" style={{ background: CUL[r.nivel] }}>{ETICHETA[r.nivel]}</span></td>
                <td className="space-x-3 text-sm print:hidden">
                  {r.cap && r.nivel < 3 && <Link href={`/invata/${n}/lectii/${r.cap.lectii[0].id}`} className="text-mov underline">Recitește lecțiile</Link>}
                  <Link href={`/elev/antrenament?clasa=${n}&subiecte=${r.subiecte}&nivel=${r.exerseaza}&n=10`} className="font-semibold text-mov underline">Exersează ▶</Link>
                  {r.cap && r.cap.numar > 0 && <Link href={`/invata/${n}/teste/formativ-cap${r.cap.numar}?nivel=${["start", "start", "antrenament", "campion"][r.nivel]}`} className="text-mov underline">Evaluare pe capitol</Link>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }

  const peCapitol = new Map<string, { o: number; m: number }>();
  itemi.forEach((x, i) => {
    const k = x.capitol ?? "";
    const v = peCapitol.get(k) ?? { o: 0, m: 0 };
    v.m += x.puncte;
    if (corecte[i]) v.o += x.puncte;
    peCapitol.set(k, v);
  });
  const CULORI = { FB: "#2e9e5b", B: "#2f6fd1", S: "#e07a1f", I: "#d9534f" } as const;
  return (
    <section className="mt-6 rounded-3xl bg-hartie p-5 shadow-md ring-2 ring-mov/20">
      <div className="flex flex-wrap items-center gap-4">
        <div className="rounded-3xl px-6 py-4 text-center text-white" style={{ background: CULORI[cal] }}>
          <div className="text-4xl font-bold">{cal}</div>
          <div className="text-sm">{NUME_CALIFICATIV[cal]}</div>
        </div>
        <div>
          <p className="text-2xl font-bold text-mov-inchis">{obtinut} din {maxim} puncte ({procent}%)</p>
          <p className="text-gray-700">{cal === "FB" ? "Excelent! Poți încerca nivelul următor." : cal === "B" ? "Bine! Uită-te la greșeli și mai exersează puțin." : cal === "S" ? "Ai pus bazele. Recitește lecțiile și exersează." : "Hai să reluăm lecțiile împreună, pas cu pas."}</p>
        </div>
      </div>
      {peCapitol.size > 1 && (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {[...peCapitol].map(([k, v]) => {
            const cap = capitole.find((c) => c.id === k);
            return (
              <li key={k} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 ring-1 ring-mov/10">
                <span>{cap?.icon} {cap?.titlu ?? "Recapitulare"}</span>
                <b>{v.o}/{v.m}</b>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
