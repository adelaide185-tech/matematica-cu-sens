"use client";

import { useMemo, useState } from "react";
import { CeasTras } from "@/atelier/CeasTras";
import { AntetAtelier, Comutator, Provocare, useScor, useSeed } from "@/atelier/Provocare";
import { Rng } from "@/motor/rng";

type Nivel = "ore" | "jumatati" | "cinci" | "minut";
const PAS: Record<Nivel, number> = { ore: 60, jumatati: 30, cinci: 5, minut: 1 };
const EXPRIMARI = (h: number, m: number) =>
  m === 0 ? `ora ${h} fix` : m === 30 ? `${h} și jumătate` : m === 15 ? `${h} și un sfert` : m === 45 ? `${h === 12 ? 1 : h + 1} fără un sfert` : `${h}:${String(m).padStart(2, "0")}`;

/** Ceasul: copilul trage acele la ora cerută (ore fixe → jumătăți → din 5 în 5 → la minut). */
export default function AtelierCeas() {
  const [nivel, setNivel] = useState<Nivel>("jumatati");
  const [seed, setSeed] = useSeed();
  const scor = useScor();
  const e = useMemo(() => {
    const rng = new Rng(seed);
    const h = rng.int(1, 12);
    const pas = PAS[nivel];
    let m = pas >= 60 ? 0 : rng.int(0, 60 / pas - 1) * pas;
    if (nivel === "cinci" && m === 0) m = 5 * rng.int(1, 11);
    const t = (h % 12) * 60 + m;
    return { h, m, t, pas, text: EXPRIMARI(h, m) };
  }, [seed, nivel]);
  return (
    <main className="mx-auto max-w-4xl px-4 pb-12">
      <AntetAtelier icon="🕒" titlu="Ceasul" text="Trage acul mare (minutele) și acul mic (orele) până ceasul arată ora cerută." />
      <Comutator<Nivel> optiuni={[{ id: "ore", nume: "Ore fixe" }, { id: "jumatati", nume: "Și jumătate" }, { id: "cinci", nume: "Din 5 în 5" }, { id: "minut", nume: "La minut" }]}
        valoare={nivel} onChange={(n) => { setNivel(n); setSeed(); }} />
      <Provocare cheie={`${seed}${nivel}`} corect={e.t} onNou={() => setSeed()} scor={scor}
        enunt={<>Pune acele la <span className="whitespace-nowrap text-mov">{e.text}</span>{e.text.includes(":") ? "" : ` (${e.h}:${String(e.m).padStart(2, "0")})`}.</>}
        indicii={[
          e.m === 0 ? "La „fix”, acul mare stă pe 12." : `Acul mare arată minutele: de la 12, fiecare cifră înseamnă încă 5 minute. ${e.m} minute${e.m % 5 === 0 ? ` = cifra ${e.m / 5}` : ""}.`,
          `Acul mic arată ora: e ${e.m >= 30 ? `între ${e.h} și ${e.h === 12 ? 1 : e.h + 1}` : `la ${e.h}${e.m ? " (puțin după)" : ""}`}.`,
        ]}>
        {(onValoare, indiciu) => <CeasTras pas={e.pas} onValoare={onValoare} indiciu={indiciu} />}
      </Provocare>
    </main>
  );
}
