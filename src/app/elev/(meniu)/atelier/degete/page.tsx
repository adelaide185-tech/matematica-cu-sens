"use client";

import Link from "next/link";
import { useState } from "react";
import { JetoaneSute, MainiFingerMath } from "@/antrenament/mecanici/Degete";
import { descriereNumar, dinMaini, inMaini, type Maini } from "@/motor/fingerMath";

/**
 * Atelier interactiv · Finger Math: spațiu liber de explorare.
 * Copilul (sau profesorul, la tablă) ridică degetele și vede numărul; sau scrie un număr și îl vede pe mâini.
 */
export default function AtelierDegete() {
  const [maini, setMaini] = useState<Maini>(inMaini(0));
  const [indiciu, setIndiciu] = useState(1);
  const [doarDreapta, setDoarDreapta] = useState(false);
  // clasa a II-a: concentrul 10–1000, sutele pe jetoane de 100
  const [cuSute, setCuSute] = useState(false);
  const [sute, setSute] = useState(0);
  const n = (cuSute ? sute * 100 : 0) + dinMaini(maini);

  const seteaza = (v: number) => {
    const x = Math.max(0, Math.min(doarDreapta ? 9 : cuSute ? 999 : 99, Math.round(v)));
    if (cuSute) setSute(Math.floor(x / 100));
    setMaini(inMaini(x % 100));
  };

  return (
    <main className="mx-auto max-w-4xl px-4 pb-12">
      <div className="py-4">
        <Link href="/elev/atelier" className="text-mov underline">← Atelierul</Link>
      </div>
      <h1 className="text-center text-3xl font-bold text-mov sm:text-4xl">✋ Atelier: numerele pe degete</h1>
      <p className="mx-auto mt-2 max-w-2xl text-center text-lg text-gray-700">
        Mâna <b style={{ color: "#2f6fd1" }}>stângă</b> arată <b>zecile</b>: degetul mare = 50, fiecare deget = 10.
        Mâna <b style={{ color: "#f2a20c" }}>dreaptă</b> arată <b>unitățile</b>: degetul mare = 5, fiecare deget = 1.
      </p>

      <section className="mt-6 rounded-3xl bg-hartie p-5 shadow-md">
        {cuSute && <JetoaneSute sute={sute} indiciu={indiciu} onSchimba={setSute} />}
        <MainiFingerMath maini={maini} interactiv indiciu={indiciu} doarDreapta={doarDreapta} arataNumar={!cuSute}
          onSchimba={(m) => setMaini(doarDreapta ? { ...m, stanga: { mare: false, degete: 0 } } : m)} />
        {cuSute && <div className="mt-2 text-center text-4xl font-bold text-mov-inchis tabular-nums">{sute * 100} + {dinMaini(maini)} = {n}</div>}
        <p className="mt-2 text-center text-gray-600">{descriereNumar(n)}</p>
      </section>

      <section className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <label className="flex items-center gap-2 text-lg font-semibold">
          Arată numărul:
          <input type="number" min={0} max={doarDreapta ? 9 : cuSute ? 999 : 99} value={n}
            onChange={(e) => seteaza(Number(e.target.value))}
            className="h-tinta w-24 rounded-2xl border-2 border-mov px-3 text-center text-2xl font-bold" />
        </label>
        <button onClick={() => seteaza(n - 1)} className="h-tinta rounded-2xl bg-hartie px-4 text-2xl font-bold shadow" aria-label="Scade 1">− 1</button>
        <button onClick={() => seteaza(n + 1)} className="h-tinta rounded-2xl bg-hartie px-4 text-2xl font-bold shadow" aria-label="Adună 1">+ 1</button>
        <button onClick={() => seteaza(n + 10)} className="h-tinta rounded-2xl bg-hartie px-4 text-2xl font-bold shadow" aria-label="Adună 10" disabled={doarDreapta}>+ 10</button>
        <button onClick={() => seteaza(0)} className="h-tinta rounded-2xl bg-hartie px-4 text-lg font-bold shadow">Șterge</button>
      </section>

      <section className="mt-4 flex flex-wrap justify-center gap-4 text-lg">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={doarDreapta} onChange={(e) => { setDoarDreapta(e.target.checked); setCuSute(false); setSute(0); setMaini(inMaini(Math.min(n % 10, 9))); }} />
          Doar unitățile (0–9, clasa I)
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={cuSute} onChange={(e) => { setCuSute(e.target.checked); setDoarDreapta(false); setSute(0); }} />
          Cu sute pe jetoane (10–1000, clasa a II-a)
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={indiciu >= 1} onChange={(e) => setIndiciu(e.target.checked ? 2 : 0)} />
          Arată valoarea fiecărui deget
        </label>
      </section>

      <div className="mt-8 text-center">
        <Link href="/elev/antrenament?clasa=2&subiecte=fm.degete&nivel=usor&n=10"
          className="inline-block rounded-2xl bg-mov px-6 py-3 text-lg font-bold text-white shadow">
          Exersează: „Numerele pe degete” ▶
        </Link>
      </div>
    </main>
  );
}
