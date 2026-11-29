"use client";

import { useMemo, useState } from "react";
import { AxaSalturi } from "@/atelier/AxaSalturi";
import { AlegeClasa, AntetAtelier, Comutator, Provocare, useScor, useSeed } from "@/atelier/Provocare";
import { axaSalturi } from "@/antrenament/subiecte/construite";
import { Rng } from "@/motor/rng";
import type { Clasa } from "@/motor/tipuri";

type Mod = "exercitii" | "liber";

/** Axa numerelor cu salturi: calcul (+/−) și înmulțirea ca salturi egale; mod liber pentru tablă. */
export default function AtelierAxa() {
  const [mod, setMod] = useState<Mod>("exercitii");
  const [clasa, setClasa] = useState<Clasa>(2);
  const [seed, setSeed] = useSeed();
  const [salt, setSalt] = useState(5);
  const [pana, setPana] = useState(50);
  const scor = useScor();
  const e = useMemo(() => axaSalturi.exercitiu(new Rng(seed), clasa === 1 ? "usor" : "mediu", clasa), [seed, clasa]);
  return (
    <main className="mx-auto max-w-5xl px-4 pb-12">
      <AntetAtelier icon="🐸" titlu="Axa numerelor" text={<>Broscuța pornește de la primul număr și sare. Salturile <b className="text-albastru">albastre</b> merg înainte (+), cele <b className="text-portocaliu">portocalii</b> înapoi (−).</>} />
      <Comutator<Mod> optiuni={[{ id: "exercitii", nume: "Exerciții" }, { id: "liber", nume: "Liber (salturi egale)" }]} valoare={mod} onChange={setMod} />
      {mod === "exercitii" && e.mecanica.tip === "axaSalturi" && e.raspuns.tip === "construit" ? (
        <>
          <div className="mt-4"><AlegeClasa clasa={clasa} clase={[1, 2, 3]} onChange={(c) => { setClasa(c as Clasa); setSeed(); }} /></div>
          <Provocare cheie={e.cheie + seed} enunt={e.enunt} corect={e.raspuns.valoare} indicii={e.indicii} onNou={() => setSeed()} scor={scor}>
            {(onValoare, indiciu) => e.mecanica.tip === "axaSalturi" && (
              <AxaSalturi start={e.mecanica.start} salturi={e.mecanica.salturi} de={e.mecanica.de} pana={e.mecanica.pana} onValoare={onValoare} indiciu={indiciu} />
            )}
          </Provocare>
        </>
      ) : (
        <section className="mt-5 rounded-3xl bg-hartie p-4 shadow-md sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
            <label>Saltul: <input type="number" min={1} max={100} value={salt} onChange={(x) => setSalt(Math.max(1, Math.min(100, Number(x.target.value))))} className="ml-1 h-11 w-20 rounded-xl border-2 border-mov/30 text-center text-lg font-bold" /></label>
            <label>Axa până la: <input type="number" min={10} max={1000} step={10} value={pana} onChange={(x) => setPana(Math.max(10, Math.min(1000, Number(x.target.value))))} className="ml-1 h-11 w-24 rounded-xl border-2 border-mov/30 text-center text-lg font-bold" /></label>
          </div>
          <AxaSalturi key={`${salt}-${pana}`} start={0} salturi={[salt, -salt, 10, 1, -10, -1].filter((v, i, a) => a.indexOf(v) === i)} de={0} pana={pana} alegeStart indiciu={1} />
          <p className="mt-2 text-center text-sm text-gray-600">Ex.: 4 salturi de câte 6 pornind de la 0 arată 4 × 6. Atinge axa ca să alegi alt punct de pornire.</p>
        </section>
      )}
    </main>
  );
}
