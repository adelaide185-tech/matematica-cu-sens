"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { evalueazaEstimare, mesajSens, simbol, type ProvocareEstimare, type VariantaEstimare } from "@/motor/estimare/estimare";
import { tranzitie } from "@/jocuri/miscare";

const fmt = (n: number) => (Math.abs(n) >= 10000 ? n.toLocaleString("ro-RO").replace(/\./g, " ") : String(n));

/**
 * „Estimez, apoi calculez” (Singapore Math).
 * Pasul 1: alege cam cât o să iasă (fără calcul). Pasul 2: scrie rezultatul exact, apasă „Are sens?”
 * ca să-l compare cu estimarea, apoi „Verifică” (butonul paginii). Valoarea trimisă = rezultatul exact.
 */
export function EstimezCalculez({ p, indiciu, rezolvat, onValoare }: { p: ProvocareEstimare; indiciu: number; rezolvat: boolean; onValoare?: (v: unknown) => void }) {
  const [ales, setAles] = useState<VariantaEstimare | null>(null);
  const [text, setText] = useState("");
  const [sens, setSens] = useState<{ sens: boolean; mesaj: string } | null>(null);
  const pas = ales ? 2 : 1;

  const scrie = (v: string) => {
    const t = v.replace(/\D/g, "").slice(0, 8);
    setText(t);
    setSens(null);
    onValoare?.(t ? Number(t) : null);
  };

  // tastatura fizică (desktop, tabla interactivă): doar pe exercițiul care are focusul, la pasul 2
  const zona = useRef<HTMLElement>(null);
  useEffect(() => { if (pas === 2) zona.current?.focus({ preventScroll: true }); }, [pas]);
  const taste = (e: React.KeyboardEvent) => {
    if (pas !== 2 || rezolvat) return;
    if (/^\d$/.test(e.key)) { e.preventDefault(); scrie(text + e.key); }
    else if (e.key === "Backspace") { e.preventDefault(); scrie(text.slice(0, -1)); }
  };

  const fb = ales ? evalueazaEstimare(ales, p) : null;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-5 text-center text-5xl font-extrabold tabular-nums text-mov-inchis sm:text-6xl" aria-label="Calculul">
        {fmt(p.a)} {simbol(p.op)} {fmt(p.b)} = <span className="text-mov">?</span>
      </div>

      <section aria-label="Pasul 1: estimează">
        <p className="mb-2 text-lg font-bold text-mov">
          <span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-mov text-white">1</span>
          {p.prag ? "Rezultatul este…" : "Cam cât o să iasă? Nu calcula încă!"}
        </p>
        <div className={`grid gap-3 ${p.variante.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
          {p.variante.map((v) => {
            const eAles = ales?.valoare === v.valoare;
            const arata = ales && (eAles || v.corecta);
            return (
              <motion.button key={v.valoare} type="button" disabled={!!ales || rezolvat} whileTap={{ scale: 0.95 }} transition={tranzitie("scurt")}
                onClick={() => setAles(v)}
                className={`min-h-tinta rounded-2xl px-3 py-3 text-2xl font-extrabold tabular-nums shadow-sm ring-2 transition sm:text-3xl
                  ${arata && v.corecta ? "bg-verde text-white ring-verde" : arata && eAles ? "bg-galben-deschis text-mov-inchis ring-galben" : "bg-hartie text-mov-inchis ring-mov/20"}
                  ${ales && !arata ? "opacity-50" : ""}`}>
                {v.eticheta}
              </motion.button>
            );
          })}
        </div>
        {fb && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={tranzitie("scurt")}
            className={`mt-3 rounded-2xl p-3 text-lg ${fb.bine ? "bg-verde/10 text-verde ring-2 ring-verde/40" : "bg-galben-deschis text-gray-800 ring-2 ring-galben"}`}>
            {fb.bine ? "⭐ " : "💡 "}{fb.mesaj}
          </motion.p>
        )}
      </section>

      {pas === 2 && (
        <motion.section ref={zona} tabIndex={-1} onKeyDown={taste} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={tranzitie("lung")} className="mt-6 rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-mov/30" aria-label="Pasul 2: calculează exact">
          <p className="mb-2 text-lg font-bold text-mov">
            <span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-mov text-white">2</span>
            Acum calculează exact:
          </p>
          <div className="grid items-start gap-4 md:grid-cols-[1fr_300px]">
            <div className="flex flex-col items-center gap-3">
              <div className="min-w-40 rounded-2xl border-4 border-dashed border-mov bg-hartie px-6 py-2 text-center text-5xl font-bold tabular-nums text-mov-inchis" aria-label="rezultatul tău">{text || "?"}</div>
              <button type="button" disabled={!text || rezolvat} onClick={() => setSens(mesajSens(Number(text), p))}
                className="h-tinta rounded-2xl bg-galben px-5 text-xl font-extrabold text-mov-inchis shadow disabled:opacity-40">🤔 Are sens?</button>
              {sens && (
                <motion.p initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={tranzitie("scurt")} aria-live="polite"
                  className={`max-w-sm rounded-2xl p-3 text-center text-lg ${sens.sens ? "bg-verde/10 text-verde ring-2 ring-verde/40" : "bg-galben-deschis text-gray-800 ring-2 ring-galben"}`}>
                  {sens.sens ? "✓ " : "🔎 "}{sens.mesaj}
                </motion.p>
              )}
              {(rezolvat || indiciu >= 2) && <p className="max-w-sm text-center text-base text-gray-600">{rezolvat ? p.intrebareSens : p.proba}</p>}
            </div>
            <div className="mx-auto grid w-full max-w-sm grid-cols-3 gap-3 select-none">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((t) => (
                <motion.button key={t} type="button" disabled={rezolvat} whileTap={{ scale: 0.93 }} transition={tranzitie("scurt")} onClick={() => scrie(text + t)}
                  className={`h-tinta rounded-2xl bg-hartie text-4xl font-extrabold text-mov-inchis shadow-sm ring-2 ring-mov/15 ${t === "0" ? "col-span-2" : ""}`}>{t}</motion.button>
              ))}
              <motion.button type="button" disabled={rezolvat} whileTap={{ scale: 0.93 }} onClick={() => scrie(text.slice(0, -1))} aria-label="Șterge"
                className="h-tinta rounded-2xl bg-mov-deschis text-3xl font-bold text-mov">⌫</motion.button>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
}
