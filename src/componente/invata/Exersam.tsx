"use client";

import { useState } from "react";
import { VizualExercitiu } from "@/antrenament/mecanici/Mecanici";
import { raspunsPentruCopil, type Exercitiu } from "@/antrenament/tipuri";
import type { NivelElev } from "@/domeniu/niveluri";

const ETICHETA: Record<NivelElev, { nume: string; culoare: string }> = {
  start: { nume: "Start", culoare: "#2e9e5b" },
  antrenament: { nume: "Antrenament", culoare: "#2f6fd1" },
  campion: { nume: "★ Campion", culoare: "#6a59a7" },
};

/** „Să exersăm”: exercițiile lecției, cu răspunsul ascuns până când copilul îl cere. */
export function Exersam({ itemi }: { itemi: { ex: Exercitiu; nivel: NivelElev }[] }) {
  const [vazute, setVazute] = useState<Set<number>>(new Set());
  const toate = vazute.size === itemi.length;
  const arata = (i: number) => setVazute((v) => new Set(v).add(i));
  return (
    <div>
      <div className="mb-3 flex justify-end print:hidden">
        <button onClick={() => setVazute(toate ? new Set() : new Set(itemi.map((_, i) => i)))} className="rounded-xl bg-hartie px-3 py-1 text-sm font-semibold text-mov shadow">
          {toate ? "Ascunde răspunsurile" : "Arată toate răspunsurile"}
        </button>
      </div>
      <ol className="grid gap-4 md:grid-cols-2">
        {itemi.map(({ ex, nivel }, i) => (
          <li key={i} className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-mov/10 break-inside-avoid">
            <div className="flex items-start gap-2">
              <span className="font-bold text-mov">{i + 1}.</span>
              <span className="flex-1 font-semibold">{ex.enunt}</span>
              <span className="shrink-0 rounded-full px-2 py-0.5 text-xs font-bold text-white" style={{ background: ETICHETA[nivel].culoare }}>{ETICHETA[nivel].nume}</span>
            </div>
            {ex.mecanica.tip !== "expresie" && (
              <div className="mt-3 origin-top scale-90">
                <VizualExercitiu m={ex.mecanica} indiciu={0} rezolvat={false} />
              </div>
            )}
            <div className="mt-auto pt-3">
              {vazute.has(i) ? (
                <div className="rounded-xl bg-verde/10 p-3 text-sm">
                  <b className="text-verde">Răspuns: {raspunsPentruCopil(ex)}</b>
                  <div className="mt-1 text-gray-700">{ex.indicii[ex.indicii.length - 1]}</div>
                </div>
              ) : (
                <button onClick={() => arata(i)} className="text-sm font-semibold text-mov underline print:hidden">Arată răspunsul</button>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
