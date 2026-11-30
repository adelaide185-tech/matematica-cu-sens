"use client";

import Link from "next/link";
import { useState } from "react";
import { JetoaneSute, MainiFingerMath } from "@/antrenament/mecanici/Degete";
import { descriereNumar, dinMaini, inMaini, type Maini } from "@/motor/fingerMath";

/**
 * Atelier interactiv · Finger Math: spațiu liber de explorare (copilul sau profesorul, la tablă).
 * Implicit: clasa a II-a, concentrul 10–1000 — sutele pe jetoane de 100, zecile pe stânga, unitățile pe dreapta.
 * Alternativ: clasa I (0–99, doar mâinile).
 */
type Mod = "cl2" | "cl1";
const LIMITE: Record<Mod, [number, number]> = { cl2: [10, 1000], cl1: [0, 99] };

export default function AtelierDegete() {
  const [mod, setMod] = useState<Mod>("cl2");
  const [sute, setSute] = useState(1);
  const [maini, setMaini] = useState<Maini>(inMaini(25));
  const [indiciu, setIndiciu] = useState(2);
  const cuSute = mod === "cl2";
  const n = (cuSute ? sute * 100 : 0) + dinMaini(maini);
  const [min, max] = LIMITE[mod];

  const seteaza = (v: number) => {
    const x = Math.max(min, Math.min(max, Math.round(Number.isFinite(v) ? v : min)));
    setSute(cuSute ? Math.floor(x / 100) : 0);
    setMaini(inMaini(cuSute ? x % 100 : x));
  };
  const schimbaMod = (m: Mod) => {
    setMod(m);
    if (m === "cl2") { setSute(1); setMaini(inMaini(25)); } else { setSute(0); setMaini(inMaini(25)); }
  };
  // la 1000 nu mai ridicăm degete: 10 jetoane de 100
  const laMie = cuSute && sute >= 10;

  return (
    <main className="mx-auto max-w-4xl px-4 pb-12">
      <div className="py-4"><Link href="/elev/atelier" className="text-mov underline">← Atelierul</Link></div>
      <h1 className="text-center text-3xl font-bold text-mov sm:text-4xl">✋ Atelier: numerele pe degete</h1>
      <p className="mx-auto mt-2 max-w-2xl text-center text-lg text-gray-700">
        {cuSute && <><b style={{ color: "#e0483e" }}>Sutele</b> se pun cu <b>jetoane de 100</b>. </>}
        Mâna <b style={{ color: "#2f6fd1" }}>stângă</b> arată <b>zecile</b> (degetul mare = 50, fiecare deget = 10),
        mâna <b style={{ color: "#f2a20c" }}>dreaptă</b> arată <b>unitățile</b> (degetul mare = 5, fiecare deget = 1).
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-2" role="tablist">
        {([["cl2", "Clasa a II-a · 10–1000"], ["cl1", "Clasa I · 0–99"]] as const).map(([id, nume]) => (
          <button key={id} role="tab" aria-selected={mod === id} type="button" onClick={() => schimbaMod(id)}
            className={`h-tinta rounded-2xl px-5 text-lg font-bold shadow ${mod === id ? "bg-mov text-white" : "bg-hartie text-mov"}`}>{nume}</button>
        ))}
      </div>

      <section className="mt-5 rounded-3xl bg-hartie p-5 shadow-md">
        {cuSute && (
          <JetoaneSute sute={sute} indiciu={indiciu} max={10}
            onSchimba={(s) => { const x = Math.max(min, Math.min(max, s * 100 + (s >= 10 ? 0 : dinMaini(maini)))); seteaza(x); }} />
        )}
        <div className={laMie ? "pointer-events-none opacity-40" : ""}>
          <MainiFingerMath maini={maini} interactiv={!laMie} indiciu={indiciu} arataNumar={!cuSute}
            onSchimba={(m) => seteaza((cuSute ? sute * 100 : 0) + dinMaini(m))} />
        </div>
        {cuSute && (
          <div className="mt-2 text-center text-4xl font-bold tabular-nums text-mov-inchis sm:text-5xl">
            {sute * 100} + {Math.floor(dinMaini(maini) / 10) * 10} + {dinMaini(maini) % 10} = {n}
          </div>
        )}
        <p className="mt-2 text-center text-gray-600">{laMie ? "1000 = 10 jetoane de 100" : descriereNumar(n)}</p>
        {cuSute && n < 10 && <p className="text-center text-sm text-red-700">La clasa a II-a lucrăm de la 10 în sus.</p>}
      </section>

      <section className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <label className="flex items-center gap-2 text-lg font-semibold">
          Arată numărul:
          <input type="number" min={min} max={max} value={n} onChange={(e) => seteaza(Number(e.target.value))}
            className="h-tinta w-28 rounded-2xl border-2 border-mov px-3 text-center text-2xl font-bold" />
        </label>
        {[-1, 1, 10, ...(cuSute ? [100] : [])].map((d) => (
          <button key={d} type="button" onClick={() => seteaza(n + d)} className="h-tinta min-w-tinta rounded-2xl bg-hartie px-4 text-2xl font-bold shadow" aria-label={d > 0 ? `Adună ${d}` : `Scade ${-d}`}>
            {d > 0 ? `+ ${d}` : `− ${-d}`}
          </button>
        ))}
        <button type="button" onClick={() => seteaza(min)} className="h-tinta rounded-2xl bg-hartie px-4 text-lg font-bold shadow">De la capăt</button>
      </section>

      <label className="mt-4 flex items-center justify-center gap-2 text-lg">
        <input type="checkbox" checked={indiciu >= 1} onChange={(e) => setIndiciu(e.target.checked ? 2 : 0)} className="h-5 w-5" />
        Arată valoarea fiecărui deget
      </label>

      <div className="mt-8 text-center">
        <Link href={`/elev/antrenament/porneste?clasa=${cuSute ? 2 : 1}&subiecte=fm.degete&nivel=${cuSute ? "mediu" : "usor"}&n=10`}
          className="inline-block rounded-2xl bg-mov px-6 py-3 text-lg font-bold text-white shadow">
          Exersează: „Numerele pe degete” ▶
        </Link>
      </div>
    </main>
  );
}
