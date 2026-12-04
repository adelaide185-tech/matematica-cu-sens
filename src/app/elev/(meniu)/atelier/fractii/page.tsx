"use client";

import { useMemo, useState } from "react";
import { FractieInteractiva } from "@/antrenament/mecanici/MecaniciC";
import { AntetAtelier, Provocare, useScor, useSeed } from "@/atelier/Provocare";
import { Rng } from "@/motor/rng";

const NUMITORI = [2, 3, 4, 5, 6, 8, 10];

/** Fracții: copilul colorează exact fracția cerută dintr-o figură (uneori împărțită în mai multe părți decât numitorul). */
export default function AtelierFractii() {
  const [seed, setSeed] = useSeed();
  const [avansat, setAvansat] = useState(false);
  const scor = useScor();
  const e = useMemo(() => {
    const rng = new Rng(seed);
    const n = rng.pick(avansat ? NUMITORI : [2, 3, 4, 6, 8]);
    const k = avansat && n <= 5 && rng.bool() ? 2 : 1; // figură cu 2× mai multe părți: 1/4 dintr-un întreg cu 8 felii
    const m = rng.int(1, n - 1);
    const forma = rng.bool() ? ("cerc" as const) : ("dreptunghi" as const);
    return { n, k, m, forma, parti: n * k, corect: m * k };
  }, [seed, avansat]);
  return (
    <main className="mx-auto max-w-4xl px-4 pb-12">
      <AntetAtelier icon="🍕" titlu="Fracții: colorează" text="Atinge părțile ca să le colorezi. Numitorul spune în câte părți egale e împărțit întregul; numărătorul — câte iei." />
      <label className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={avansat} onChange={(x) => { setAvansat(x.target.checked); setSeed(); }} className="h-5 w-5" /> Provocare (fracții echivalente: 1/4 dintr-o pizza cu 8 felii)
      </label>
      <Provocare cheie={`${seed}`} corect={e.corect} onNou={() => setSeed()} scor={scor}
        enunt={<>Colorează <Fr a={e.m} b={e.n} /> din {e.forma === "cerc" ? "pizza" : "ciocolată"}.</>}
        indicii={[
          e.k > 1 ? `Întregul are ${e.parti} părți: fiecare „1/${e.n}” înseamnă ${e.k} părți.` : `Întregul are ${e.n} părți egale. Colorează ${e.m}.`,
          `Trebuie colorate ${e.corect} ${e.corect === 1 ? "parte" : "părți"} din ${e.parti}.`,
        ]}>
        {(onValoare, indiciu) => <FractieInteractiva forma={e.forma} parti={e.parti} onValoare={onValoare} indiciu={indiciu} />}
      </Provocare>
    </main>
  );
}

function Fr({ a, b }: { a: number; b: number }) {
  return (
    <span className="mx-1 inline-flex flex-col items-center align-middle text-3xl leading-none">
      <span>{a}</span><span className="my-0.5 h-0.5 w-8 bg-mov-inchis" /><span>{b}</span>
    </span>
  );
}
