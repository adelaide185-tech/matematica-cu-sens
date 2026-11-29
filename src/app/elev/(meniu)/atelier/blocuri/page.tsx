"use client";

import { useMemo, useState } from "react";
import { PlanseBlocuri } from "@/atelier/PlanseBlocuri";
import { AntetAtelier, Comutator, Provocare, useScor, useSeed } from "@/atelier/Provocare";
import { blocuriSchimb } from "@/antrenament/subiecte/construite";
import { Rng } from "@/motor/rng";

type Mod = "construieste" | "adunare" | "scadere" | "liber";

/** Planșa cu blocuri U/Z/S: construiește numere, adună cu schimb, scade cu împrumut, sau lucru liber. */
export default function AtelierBlocuri() {
  const [mod, setMod] = useState<Mod>("construieste");
  const [mari, setMari] = useState(false);
  const [seed, setSeed] = useSeed();
  const scor = useScor();
  const ex = useMemo(() => {
    const rng = new Rng(seed);
    if (mod === "construieste") {
      const t = mari ? rng.int(101, 999) : rng.int(11, 99);
      return { cheie: `c${t}`, enunt: `Construiește numărul ${t}.`, a: 0, corect: t, indicii: [`${t} are ${Math.floor(t / 100) ? `${Math.floor(t / 100)} sute, ` : ""}${Math.floor(t / 10) % 10} zeci și ${t % 10} unități.`, "Numără blocurile de pe fiecare coloană."], plansa: "construieste" as const };
    }
    if (mod === "liber") return null;
    // generatorul noțiunii op.blocuri, până iese operația aleasă
    for (let i = 0; i < 50; i++) {
      const e = blocuriSchimb.exercitiu(rng, mari ? "mediu" : "usor", mari ? 3 : 2);
      if (e.mecanica.tip === "plansa" && e.mecanica.mod === mod && e.raspuns.tip === "construit") {
        return { cheie: e.cheie, enunt: e.enunt, a: e.mecanica.a, corect: e.raspuns.valoare, indicii: e.indicii, plansa: mod };
      }
    }
    return null;
  }, [mod, mari, seed]);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-12">
      <AntetAtelier icon="🧱" titlu="Blocuri U / Z / S" text={<>O <b style={{ color: "#f2a20c" }}>unitate</b> e un cubuleț, o <b style={{ color: "#2f6fd1" }}>zece</b> e o bară de 10, o <b style={{ color: "#e0483e" }}>sută</b> e o placă de 100. Când ai 10 de același fel, le schimbi pe unul mai mare.</>} />
      <Comutator<Mod> optiuni={[{ id: "construieste", nume: "Construiește" }, { id: "adunare", nume: "Adunare cu schimb" }, { id: "scadere", nume: "Scădere cu împrumut" }, { id: "liber", nume: "Liber" }]}
        valoare={mod} onChange={(m) => { setMod(m); setSeed(); }} />
      <label className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={mari} onChange={(e) => { setMari(e.target.checked); setSeed(); }} className="h-5 w-5" /> Cu sute (numere până la 1000)
      </label>
      {mod === "liber" || !ex ? (
        <section className="mt-5 rounded-3xl bg-hartie p-4 shadow-md sm:p-6"><PlanseBlocuri mod="liber" cuSute indiciu={1} /></section>
      ) : (
        <Provocare cheie={ex.cheie + seed} enunt={ex.enunt} corect={ex.corect} indicii={ex.indicii} onNou={() => setSeed()} scor={scor}>
          {(onValoare, indiciu) => <PlanseBlocuri mod={ex.plansa} a={ex.a} cuSute={mari} onValoare={onValoare} indiciu={indiciu} />}
        </Provocare>
      )}
    </main>
  );
}
