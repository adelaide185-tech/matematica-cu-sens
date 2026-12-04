"use client";

import { useMemo, useState } from "react";
import { ModelBare } from "@/atelier/ModelBare";
import { AlegeClasa, AntetAtelier, Comutator, Provocare, useScor, useSeed } from "@/atelier/Provocare";
import { problemaBare } from "@/antrenament/subiecte/construite";
import type { NivelJoc, RandBaraDesen } from "@/antrenament/tipuri";
import { Rng } from "@/motor/rng";
import type { Clasa } from "@/motor/tipuri";

type Mod = "probleme" | "liber";
type Tip = "parte" | "rest" | "comparatie" | "ori";

/** Modelul în bare: probleme de desenat (copilul) sau modelul unei probleme proprii (profesorul, la tablă). */
export default function AtelierBare() {
  const [mod, setMod] = useState<Mod>("probleme");
  return (
    <main className="mx-auto max-w-4xl px-4 pb-12">
      <AntetAtelier icon="📏" titlu="Model în bare" text={<>Desenează problema: trage de <b className="text-mov">cercul mov</b> până când fiecare segment are lungimea potrivită. Apoi află ce e sub <b className="text-red-600">?</b></>} />
      <Comutator optiuni={[{ id: "probleme", nume: "Probleme de desenat" }, { id: "liber", nume: "Problema mea" }]} valoare={mod} onChange={setMod} />
      {mod === "probleme" ? <Probleme /> : <Liber />}
    </main>
  );
}

function Probleme() {
  const [clasa, setClasa] = useState<Clasa>(2);
  const [nivel, setNivel] = useState<NivelJoc>("usor");
  const [seed, setSeed] = useSeed();
  const scor = useScor();
  const p = useMemo(() => problemaBare(new Rng(seed), clasa, nivel), [seed, clasa, nivel]);
  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
        <AlegeClasa clasa={clasa} onChange={(c) => { setClasa(c as Clasa); setSeed(); }} />
        <div className="flex gap-1 text-sm">
          {(["usor", "mediu"] as NivelJoc[]).map((n) => (
            <button key={n} type="button" onClick={() => { setNivel(n); setSeed(); }} className={`h-10 rounded-xl px-3 font-bold ${nivel === n ? "bg-mov text-white" : "bg-hartie text-mov shadow"}`}>{n === "usor" ? "Ușor" : "Mediu"}</button>
          ))}
        </div>
      </div>
      <Provocare cheie={p.cheie + seed} enunt={p.enunt} corect={p.r} onNou={() => setSeed()} scor={scor}
        indicii={["Uită-te la model: ce parte e sub „?”? Ce operație o află?", `${p.pasi[0]} ${p.pasi[1]}.`]}>
        {(onValoare, indiciu) => <ModelBare randuri={p.randuri} onValoare={onValoare} indiciu={indiciu} />}
      </Provocare>
    </>
  );
}

const TIPURI: { id: Tip; nume: string; a: string; b: string }[] = [
  { id: "parte", nume: "Parte + parte = ?", a: "Prima parte", b: "A doua parte" },
  { id: "rest", nume: "Întreg − parte = ?", a: "Întregul", b: "Partea cunoscută" },
  { id: "comparatie", nume: "Cu … mai mult", a: "Primul", b: "Cu cât mai mult" },
  { id: "ori", nume: "De … ori mai mult", a: "Primul", b: "De câte ori" },
];

function Liber() {
  const [tip, setTip] = useState<Tip>("parte");
  const [a, setA] = useState(35);
  const [b, setB] = useState(12);
  const t = TIPURI.find((x) => x.id === tip)!;
  const randuri: RandBaraDesen[] | null = useMemo(() => {
    if (!(a > 0 && b > 0)) return null;
    if (tip === "parte") return [{ eticheta: "", parti: [{ valoare: a }, { valoare: b, culoare: "#f9c50f" }], total: { valoare: a + b, ascuns: true } }];
    if (tip === "rest") return a > b ? [{ eticheta: "", parti: [{ valoare: b, culoare: "#f4a6a0" }, { valoare: a - b, ascuns: true }], total: { valoare: a } }] : null;
    if (tip === "comparatie") return [{ eticheta: "A", parti: [{ valoare: a }] }, { eticheta: "B", parti: [{ valoare: a, culoare: "#8fb3ef" }, { valoare: b, culoare: "#7fc6a4" }], total: { valoare: a + b, ascuns: true } }];
    return b <= 10 ? [{ eticheta: "A", parti: [{ valoare: a }] }, { eticheta: "B", parti: Array.from({ length: b }, () => ({ valoare: a, culoare: "#8fb3ef" })), total: { valoare: a * b, ascuns: true } }] : null;
  }, [tip, a, b]);
  const rezultat = tip === "parte" ? a + b : tip === "rest" ? a - b : tip === "comparatie" ? a + b : a * b;
  const [arata, setArata] = useState(false);
  return (
    <section className="mt-5 rounded-3xl bg-hartie p-4 shadow-md sm:p-6">
      <p className="text-center text-gray-600">Pentru profesor / părinte: alegeți tipul problemei și numerele; copilul desenează modelul.</p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {TIPURI.map((x) => <button key={x.id} type="button" onClick={() => setTip(x.id)} className={`rounded-xl px-3 py-2 text-sm font-bold ${tip === x.id ? "bg-mov text-white" : "bg-white text-mov shadow"}`}>{x.nume}</button>)}
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-4">
        <label className="text-sm font-semibold">{t.a}<input type="number" min={1} max={999} value={a} onChange={(e) => setA(Math.max(0, Math.min(999, Number(e.target.value))))} className="ml-2 h-12 w-24 rounded-xl border-2 border-mov/30 text-center text-xl font-bold" /></label>
        <label className="text-sm font-semibold">{t.b}<input type="number" min={1} max={999} value={b} onChange={(e) => setB(Math.max(0, Math.min(999, Number(e.target.value))))} className="ml-2 h-12 w-24 rounded-xl border-2 border-mov/30 text-center text-xl font-bold" /></label>
      </div>
      <div className="mt-4" key={`${tip}${a}-${b}`}>
        {randuri ? <ModelBare randuri={randuri} faraCalcul={false} /> : <p className="text-center text-red-700">{tip === "rest" ? "Întregul trebuie să fie mai mare decât partea." : "Alegeți cel mult 10 „ori”."}</p>}
      </div>
      {randuri && (
        <p className="mt-3 text-center">
          <button type="button" onClick={() => setArata((x) => !x)} className="rounded-xl bg-mov-deschis px-3 py-1 font-bold text-mov">{arata ? "Ascunde" : "Arată"} rezultatul</button>
          {arata && <b className="ml-3 text-2xl">? = {rezultat}</b>}
        </p>
      )}
    </section>
  );
}
