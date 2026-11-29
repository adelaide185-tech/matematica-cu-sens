"use client";

import { useMemo, useState } from "react";
import { PlataTrasa, textBani } from "@/atelier/PlataTrasa";
import { AntetAtelier, Comutator, Provocare, useScor, useSeed } from "@/atelier/Provocare";
import { Rng } from "@/motor/rng";

type Nivel = "lei" | "bani" | "mari";
const PRODUSE = ["un caiet", "o carte", "un suc", "o minge", "un creion", "un ghiozdan", "o jucărie", "un puzzle", "o plăcintă", "un set de acuarele"];
const PIESE: Record<Nivel, number[]> = { lei: [100, 500, 1000], bani: [10, 50, 100, 500, 1000], mari: [100, 500, 1000, 5000, 10000] };

/** Magazinul: copilul trage exact banii potriviți pe tejghea. */
export default function AtelierBani() {
  const [nivel, setNivel] = useState<Nivel>("lei");
  const [seed, setSeed] = useSeed();
  const scor = useScor();
  const e = useMemo(() => {
    const rng = new Rng(seed);
    const produs = rng.pick(PRODUSE);
    const pret = nivel === "lei" ? rng.int(2, 30) * 100 : nivel === "bani" ? rng.int(11, 99) * 10 : rng.int(12, 250) * 100;
    return { produs, pret };
  }, [seed, nivel]);
  return (
    <main className="mx-auto max-w-4xl px-4 pb-12">
      <AntetAtelier icon="🪙" titlu="Magazinul" text="Trage bancnotele și monedele pe tejghea ca să plătești exact prețul. 1 leu = 100 de bani." />
      <Comutator<Nivel> optiuni={[{ id: "lei", nume: "Lei (până la 30)" }, { id: "bani", nume: "Lei și bani" }, { id: "mari", nume: "Sume mari" }]}
        valoare={nivel} onChange={(n) => { setNivel(n); setSeed(); }} />
      <Provocare cheie={`${seed}${nivel}`} corect={e.pret} onNou={() => setSeed()} scor={scor}
        enunt={<>Plătește exact pentru {e.produs}.</>}
        indicii={[`Începe cu bancnotele mari, cât timp nu depășești ${textBani(e.pret)}.`, "Dacă ai pus prea mult, atinge un ban de pe tejghea ca să-l iei înapoi."]}>
        {(onValoare) => <PlataTrasa disponibile={PIESE[nivel]} pret={e.pret} produs={e.produs} onValoare={onValoare} />}
      </Provocare>
    </main>
  );
}
