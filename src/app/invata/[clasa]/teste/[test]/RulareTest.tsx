"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CURRICULUM_CLASA_2 } from "@/continut";
import { SUBIECTE_CAPITOL, testClasa2 } from "@/continut/clasa-2/teste";
import { genereazaTest, type ItemGenerat } from "@/servicii/generare";
import { VizualExercitiu, areIntrareProprie } from "@/antrenament/mecanici/Mecanici";
import { raspunsPentruCopil, verificaRaspuns, type Exercitiu } from "@/antrenament/tipuri";
import { calificativ, descriptori, NUME_CALIFICATIV } from "@/motor/barem";
import type { NivelElev } from "@/domeniu/niveluri";

const NIVELURI: { id: NivelElev; nume: string; text: string; culoare: string }[] = [
  { id: "start", nume: "Start", text: "Exerciții de bază, pas cu pas.", culoare: "#2e9e5b" },
  { id: "antrenament", nume: "Antrenament", text: "Exerciții obișnuite, ca la clasă.", culoare: "#2f6fd1" },
  { id: "campion", nume: "Campion", text: "Provocări pentru cei siguri pe ei.", culoare: "#6a59a7" },
];
const JOC = ["usor", "mediu", "provocare"] as const;

function intrareProprie(ex: Exercitiu) {
  const t = ex.raspuns.tip;
  return t === "construit" || t === "ordine" || t === "multime" || areIntrareProprie(ex.mecanica);
}

/** Valoarea scrisă de copil, transformată în ce așteaptă verificaRaspuns. */
function deVerificat(ex: Exercitiu, v: unknown): unknown {
  const r = ex.raspuns;
  if (r.tip === "campuri") return Array.isArray(v) ? v.map((x) => (x === "" || x == null ? NaN : Number(x))) : [];
  if (r.tip === "numar" && !intrareProprie(ex)) return v === "" || v == null ? NaN : Number(String(v).trim());
  return v;
}

export function RulareTest({ id }: { id: string }) {
  const test = testClasa2(id)!;
  const q = useSearchParams();
  const router = useRouter();
  const barem = q.get("barem") === "1";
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
  const pune = useCallback((i: number, v: unknown) => setRaspunsuri((r) => ({ ...r, [i]: v })), []);

  const maxim = itemi.reduce((s, x) => s + x.puncte, 0);
  const corecte = itemi.map((x, i) => corectat && verificaRaspuns(x.ex.raspuns, deVerificat(x.ex, raspunsuri[i])));
  const obtinut = itemi.reduce((s, x, i) => s + (corecte[i] ? x.puncte : 0), 0);
  const procent = maxim ? Math.round((obtinut / maxim) * 100) : 0;
  const nrRaspunse = itemi.filter((_, i) => raspunsuri[i] !== undefined && raspunsuri[i] !== "").length;

  const antet = (
    <header className="rounded-3xl bg-mov p-6 text-white shadow-lg print:bg-white print:p-0 print:text-black print:shadow-none">
      <nav className="mb-2 text-sm opacity-90 print:hidden"><Link href="/invata/2" className="underline">Clasa a II-a</Link> › <Link href="/invata/2/teste" className="underline">Teste</Link></nav>
      <h1 className="text-2xl font-bold sm:text-3xl">{test.titlu}{barem && " · BAREM"}</h1>
      <p className="mt-1 opacity-95">{test.descriere}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm print:hidden">
        <span className="font-semibold">Varianta:</span>
        {[1, 2, 3].map((v) => (
          <button key={v} onClick={() => { setRaspunsuri({}); setCorectat(false); seteaza({ v: String(v) }); }}
            className={`h-9 w-9 rounded-full font-bold ${v === varianta ? "bg-white text-mov" : "bg-white/20"}`} aria-pressed={v === varianta}>{v}</button>
        ))}
        {test.cuNivel && baza !== null && (
          <button onClick={() => { setRaspunsuri({}); setCorectat(false); seteaza({ nivel: null }); }} className="ml-2 rounded-xl bg-white/20 px-3 py-1 font-semibold">
            Nivel: {NIVELURI[baza].nume} · schimbă
          </button>
        )}
        <span className="ml-auto">⏱ aprox. {test.minute} min · {maxim} puncte</span>
      </div>
      <p className="mt-1 hidden text-sm print:block">Varianta {varianta}{baza !== null ? ` · nivel ${NIVELURI[baza].nume}` : ""} · Nume: ______________________ · Data: __________</p>
    </header>
  );

  if (test.cuNivel && baza === null) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-6">
        {antet}
        <h2 className="mt-8 text-2xl font-bold text-mov">Alege nivelul</h2>
        <p className="text-gray-700">Nu știi ce să alegi? <Link href="/invata/2/teste/diagnostic" className="font-semibold text-mov underline">Fă întâi testul „Află-ți nivelul”</Link>.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {NIVELURI.map((n) => (
            <button key={n.id} onClick={() => seteaza({ nivel: n.id })} className="rounded-3xl p-6 text-left text-white shadow-md transition hover:scale-[1.02]" style={{ background: n.culoare }}>
              <div className="text-2xl font-bold">{n.id === "campion" ? "★ " : ""}{n.nume}</div>
              <div className="mt-1 opacity-95">{n.text}</div>
            </button>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 print:max-w-none print:py-0">
      {antet}
      <div className="mt-3 flex flex-wrap justify-end gap-2 print:hidden">
        <button onClick={() => window.print()} className="rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-mov ring-1 ring-mov/30">Tipărește 🖨️</button>
        <button onClick={() => seteaza({ barem: barem ? null : "1" })} className="rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-mov ring-1 ring-mov/30">
          {barem ? "Înapoi la test" : "Barem (profesor)"}
        </button>
      </div>

      {corectat && !barem && <Rezultat test={test} itemi={itemi} corecte={corecte} obtinut={obtinut} maxim={maxim} procent={procent} />}

      {test.sectiuni.map((s, si) => (
        <section key={si} className="mt-8">
          <h2 className="mb-3 border-b-2 border-mov/20 pb-1 text-xl font-bold text-mov">{s.titlu}</h2>
          <ol className="space-y-4">
            {itemi.map((x, i) => x.sectiune !== si ? null : (
              <ItemTest key={`${varianta}-${baza}-${i}`} nr={i + 1} item={x} valoare={raspunsuri[i]} pune={pune}
                corectat={corectat} corect={corecte[i]} barem={barem} />
            ))}
          </ol>
        </section>
      ))}

      {barem ? (
        <section className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-mov/20 break-inside-avoid">
          <h2 className="text-xl font-bold text-mov">Descriptori de performanță ({maxim} puncte)</h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-4">
            {descriptori(2, maxim, test.praguri).map((d) => (
              <li key={d.eticheta} className="rounded-xl bg-mov-deschis/50 p-3"><b>{d.eticheta}</b> · {NUME_CALIFICATIV[d.eticheta as keyof typeof NUME_CALIFICATIV]}<br />{d.text}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-600">Itemii se notează integral (răspuns corect = punctajul itemului). La problemele cu 2–3 puncte, profesorul poate acorda punctaj parțial pentru plan și calcul corect.</p>
        </section>
      ) : (
        <div className="mt-8 flex flex-col items-center gap-2 print:hidden">
          {!corectat ? (
            <>
              <p className="text-gray-600">Ai răspuns la {nrRaspunse} din {itemi.length} întrebări.</p>
              <button onClick={() => { setCorectat(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="rounded-2xl bg-verde px-8 py-4 text-xl font-bold text-white shadow-lg">Am terminat · Verifică ✔</button>
            </>
          ) : (
            <button onClick={() => { setRaspunsuri({}); setCorectat(false); seteaza({ v: String((varianta % 3) + 1) }); window.scrollTo({ top: 0 }); }}
              className="rounded-2xl bg-mov px-6 py-3 text-lg font-bold text-white shadow">Încearcă altă variantă ↻</button>
          )}
        </div>
      )}
    </main>
  );
}

function ItemTest({ nr, item, valoare, pune, corectat, corect, barem }: {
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

function Rezultat({ test, itemi, corecte, obtinut, maxim, procent }: {
  test: NonNullable<ReturnType<typeof testClasa2>>; itemi: ItemGenerat[]; corecte: boolean[]; obtinut: number; maxim: number; procent: number;
}) {
  const capitole = CURRICULUM_CLASA_2.capitole;
  const cal = calificativ(procent, test.praguri);

  if (test.tip === "diagnostic") {
    const randuri = test.sectiuni.map((s, si) => {
      const idx = itemi.map((x, i) => (x.sectiune === si ? i : -1)).filter((i) => i >= 0);
      let nivel = 0;
      for (const i of idx) { if (corecte[i]) nivel++; else break; }
      const capId = s.itemi[0]?.capitol ?? "";
      const cap = capitole.find((c) => c.id === capId);
      const subiecte = [...new Set(SUBIECTE_CAPITOL[capId]?.subiecte ?? [])].join(",");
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
                  {r.cap && r.nivel < 3 && <Link href={`/invata/2/lectii/${r.cap.lectii[0].id}`} className="text-mov underline">Recitește lecțiile</Link>}
                  <Link href={`/elev/antrenament?clasa=2&subiecte=${r.subiecte}&nivel=${r.exerseaza}&n=10`} className="font-semibold text-mov underline">Exersează ▶</Link>
                  {r.cap && r.cap.numar > 0 && <Link href={`/invata/2/teste/formativ-cap${r.cap.numar}?nivel=${["start", "start", "antrenament", "campion"][r.nivel]}`} className="text-mov underline">Test pe capitol</Link>}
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
