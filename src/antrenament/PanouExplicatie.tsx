"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Diagnoza } from "@/servicii/diagnoza";
import type { Exercitiu } from "./tipuri";
import { tranzitie } from "@/jocuri/miscare";

/**
 * Explicația pas cu pas, după o greșeală: întâi ce s-a întâmplat (tipul greșelii), apoi pașii unul câte unul.
 * Ultimul pas (cel cu rezultatul) apare doar după a doua încercare, ca să rămână loc de gândit.
 * „Explică-mi altfel” cere o reformulare de la modelul AI (dacă e configurat pe server).
 */
export function PanouExplicatie({ diag, ex, incercari }: { diag: Diagnoza; ex: Exercitiu; incercari: number }) {
  const [vazute, setVazute] = useState(0);
  const [altfel, setAltfel] = useState<string | null>(null);
  const [asteapta, setAsteapta] = useState(false);
  useEffect(() => { setVazute(0); setAltfel(null); }, [ex.cheie]);

  const maxVizibil = incercari >= 2 ? diag.pasi.length : Math.max(1, diag.pasi.length - 2);
  const cereAltfel = async () => {
    setAsteapta(true);
    try {
      const r = await fetch("/api/ai/explica", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fapt: ex.fapt, enunt: ex.enunt, eroare: diag.eroare, pasi: diag.pasi }),
      }).then((x) => x.json());
      setAltfel(r.text || ex.indicii.slice(0, 2).join(" "));
    } catch {
      setAltfel(ex.indicii.slice(0, 2).join(" "));
    }
    setAsteapta(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={tranzitie("scurt")}
      className="mx-auto mt-3 max-w-2xl rounded-2xl bg-white p-4 shadow ring-2 ring-mov/20" aria-live="polite">
      <p className="font-semibold text-mov-inchis">🔍 {diag.mesaj}</p>
      <ol className="mt-2 space-y-1.5">
        <AnimatePresence initial={false}>
          {diag.pasi.slice(0, vazute).map((p, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={tranzitie("scurt")}
              className="flex gap-2 rounded-xl bg-crem px-3 py-2 text-lg">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mov text-sm font-bold text-white">{i + 1}</span>
              <span>{p}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
      <div className="mt-3 flex flex-wrap gap-2">
        {vazute < maxVizibil && (
          <button type="button" onClick={() => setVazute((v) => v + 1)} className="min-h-12 rounded-xl bg-mov px-4 font-bold text-white">
            {vazute === 0 ? "Arată-mi pas cu pas" : "Pasul următor →"}
          </button>
        )}
        {vazute >= maxVizibil && maxVizibil < diag.pasi.length && (
          <span className="self-center text-sm text-gray-600">Încearcă acum tu; restul pașilor apar dacă mai e nevoie.</span>
        )}
        {!altfel && (
          <button type="button" onClick={cereAltfel} disabled={asteapta} className="min-h-12 rounded-xl bg-mov-deschis px-4 font-bold text-mov disabled:opacity-50">
            {asteapta ? "Mă gândesc…" : "🤖 Explică-mi altfel"}
          </button>
        )}
      </div>
      {altfel && <p className="mt-3 rounded-xl bg-galben-deschis p-3 text-lg">🤖 {altfel}</p>}
    </motion.div>
  );
}
