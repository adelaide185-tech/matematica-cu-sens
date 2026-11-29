"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { seedNou } from "@/motor/rng";
import { motion } from "framer-motion";
import { celebreaza, tranzitie } from "@/jocuri/miscare";

/** Antetul comun al paginilor de Atelier. */
export function AntetAtelier({ icon, titlu, text }: { icon: string; titlu: string; text: React.ReactNode }) {
  return (
    <>
      <div className="py-4"><Link href="/elev/atelier" className="text-mov underline">← Atelierul</Link></div>
      <h1 className="text-center text-3xl font-bold text-mov sm:text-4xl">{icon} {titlu}</h1>
      <p className="mx-auto mt-2 max-w-2xl text-center text-lg text-gray-700">{text}</p>
    </>
  );
}

export function Comutator<T extends string>({ optiuni, valoare, onChange }: { optiuni: { id: T; nume: string }[]; valoare: T; onChange: (v: T) => void }) {
  return (
    <div className="mt-5 flex flex-wrap justify-center gap-2" role="tablist">
      {optiuni.map((o) => (
        <button key={o.id} role="tab" aria-selected={valoare === o.id} type="button" onClick={() => onChange(o.id)}
          className={`h-tinta rounded-2xl px-5 text-lg font-bold shadow ${valoare === o.id ? "bg-mov text-white" : "bg-hartie text-mov"}`}>{o.nume}</button>
      ))}
    </div>
  );
}

export function AlegeClasa({ clasa, onChange, clase = [1, 2, 3, 4] }: { clasa: number; onChange: (c: number) => void; clase?: number[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1 text-sm">
      <span className="font-semibold text-gray-600">Clasa:</span>
      {clase.map((c) => (
        <button key={c} type="button" onClick={() => onChange(c)} className={`h-10 min-w-10 rounded-xl px-3 font-bold ${clasa === c ? "bg-mov text-white" : "bg-hartie text-mov shadow"}`}>
          {["I", "II", "III", "IV", "V"][c - 1]}
        </button>
      ))}
    </div>
  );
}

/**
 * O provocare de atelier: enunț + manipulativ + „Verifică”. Copilul construiește răspunsul pe obiect;
 * la greșeală primește un indiciu, la a doua greșeală vede rezolvarea; la reușită — confetti mic și „Alta”.
 */
export function Provocare({ cheie, enunt, corect, indicii, onNou, children, scor }: {
  /** identitatea exercițiului: la schimbare, manipulativul și starea se resetează */
  cheie: string;
  enunt: React.ReactNode;
  corect: number;
  indicii: string[];
  onNou: () => void;
  scor?: { ok: number; total: number; onRezultat: (ok: boolean) => void };
  children: (onValoare: (v: unknown) => void, indiciu: number) => React.ReactNode;
}) {
  const [valoare, setValoare] = useState<unknown>(null);
  const [incercari, setIncercari] = useState(0);
  const [stare, setStare] = useState<"lucru" | "bravo" | "ajutor">("lucru");
  const onValoare = useCallback((v: unknown) => setValoare(v), []);
  // useLayoutEffect: rulează înaintea efectelor manipulativului (care raportează valoarea inițială)
  useLayoutEffect(() => { setIncercari(0); setStare("lucru"); setValoare(null); }, [cheie]);

  const verifica = () => {
    if (valoare === null || valoare === undefined || Number.isNaN(Number(valoare))) return;
    if (Number(valoare) === corect) {
      setStare("bravo");
      scor?.onRezultat(incercari === 0);
      celebreaza("mica");
    } else {
      setIncercari((i) => i + 1);
      setStare("ajutor");
    }
  };
  const indiciu = Math.min(3, incercari);

  return (
    <section className="mt-5 rounded-3xl bg-hartie p-4 shadow-md sm:p-6">
      <h2 className="mb-4 text-center text-2xl font-bold leading-snug text-mov-inchis">{enunt}</h2>
      <div key={cheie}>{children(onValoare, indiciu)}</div>
      <div aria-live="polite" className="min-h-[3rem]">
        {stare === "bravo" && (
          <motion.p initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={tranzitie("scurt")} className="mx-auto mt-4 max-w-xl rounded-2xl bg-verde p-3 text-center text-2xl font-bold text-white">
            Bravo! {incercari === 0 ? "Din prima! 🌟" : "Ai reușit! 💪"}
          </motion.p>
        )}
        {stare === "ajutor" && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={tranzitie("scurt")} className="mx-auto mt-4 max-w-xl rounded-2xl bg-galben-deschis p-3 text-lg ring-2 ring-galben">
            💡 {indicii[Math.min(indicii.length - 1, incercari - 1)]}
          </motion.p>
        )}
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {stare !== "bravo" && (
          <button type="button" onClick={verifica} disabled={valoare === null} className="h-tinta min-w-48 rounded-2xl bg-mov px-6 text-2xl font-bold text-white shadow disabled:opacity-40">Verifică ✓</button>
        )}
        <button type="button" onClick={onNou} className={`h-tinta rounded-2xl px-6 text-xl font-bold shadow ${stare === "bravo" ? "bg-galben text-mov-inchis" : "bg-hartie text-mov"}`}>
          {stare === "bravo" ? "Încă una ▶" : "Alt exercițiu"}
        </button>
      </div>
      {scor && scor.total > 0 && <p className="mt-2 text-center text-sm text-gray-600">Din prima: {scor.ok} din {scor.total}</p>}
    </section>
  );
}

/** Scorul local al unei sesiuni de atelier. */
export function useScor() {
  const [s, setS] = useState({ ok: 0, total: 0 });
  return { ...s, onRezultat: (ok: boolean) => setS((x) => ({ ok: x.ok + (ok ? 1 : 0), total: x.total + 1 })) };
}

/**
 * Seed-ul exercițiului: fix la randarea de pe server (fără nepotriviri la hidratare),
 * apoi aleator în browser.
 */
export function useSeed(): [number, (s?: number) => void] {
  const [seed, setSeed] = useState(1);
  useEffect(() => setSeed(seedNou()), []);
  return [seed, (s?: number) => setSeed(s ?? seedNou())];
}
