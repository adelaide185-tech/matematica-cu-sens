"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Piesa } from "@/antrenament/mecanici/MecaniciC";
import { tranzitie } from "@/jocuri/miscare";

export const textBani = (b: number) => (b % 100 === 0 ? `${b / 100} ${b === 100 ? "leu" : "lei"}` : b < 100 ? `${b} bani` : `${Math.floor(b / 100)} lei și ${b % 100} bani`);

/**
 * Plata cu bani adevărați (desen): copilul TRAGE bancnotele și monedele pe tejghea.
 * Atingerea funcționează și ea (adaugă / ia înapoi), pentru tastatură și tablă.
 * Valoarea raportată: suma pusă, în bani (100 bani = 1 leu).
 */
export function PlataTrasa({ disponibile, onValoare, pret, produs }: { disponibile: number[]; onValoare?: (v: number) => void; pret?: number; produs?: string }) {
  const [plata, setPlata] = useState<{ id: number; b: number }[]>([]);
  const tejghea = useRef<HTMLDivElement>(null);
  const urmId = useRef(1);
  const tocmaATras = useRef(false);
  const total = plata.reduce((a, x) => a + x.b, 0);
  useEffect(() => onValoare?.(total), [total, onValoare]);
  const adauga = (b: number) => setPlata((p) => (p.length >= 30 ? p : [...p, { id: urmId.current++, b }]));
  const peTejghea = (x: number, y: number) => {
    const r = tejghea.current?.getBoundingClientRect();
    return Boolean(r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);
  };

  return (
    <div className="select-none text-center">
      {pret !== undefined && (
        <div className="mx-auto mb-3 flex w-fit items-center gap-3 rounded-2xl bg-galben-deschis px-5 py-2">
          <span className="text-3xl" aria-hidden>🏷️</span>
          <span className="text-xl">{produs ? <b>{produs}</b> : "Prețul"}: <b className="text-2xl">{textBani(pret)}</b></span>
        </div>
      )}
      <div ref={tejghea} className="min-h-28 rounded-2xl border-4 border-dashed border-mov/40 bg-hartie p-2">
        <div className="mb-1 text-sm font-semibold text-gray-600">Tejgheaua — trage banii aici (atinge un ban ca să-l iei înapoi)</div>
        <div className="flex flex-wrap justify-center gap-1">
          <AnimatePresence initial={false}>
            {plata.map((x) => (
              <motion.button key={x.id} type="button" layout initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={tranzitie("scurt")}
                onClick={() => setPlata((p) => p.filter((y) => y.id !== x.id))} aria-label={`ia înapoi ${textBani(x.b)}`} className="flex min-h-tinta items-center justify-center">
                <Piesa b={x.b} />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <p className="my-2 text-xl">Ai pus: <b className="tabular-nums">{textBani(total)}</b></p>
      <div className="flex flex-wrap justify-center gap-2 rounded-2xl bg-galben-deschis p-3">
        {[...disponibile].sort((a, b) => b - a).map((b) => (
          <motion.div key={b} drag dragSnapToOrigin whileDrag={{ scale: 1.1, zIndex: 20 }}
            className="flex min-h-tinta min-w-tinta cursor-grab touch-none items-center justify-center rounded-xl p-1 hover:bg-white/60 active:cursor-grabbing"
            role="button" tabIndex={0} aria-label={`adaugă ${textBani(b)}`}
            onDragStart={() => { tocmaATras.current = true; }}
            onDragEnd={(_, info) => {
              if (peTejghea(info.point.x - window.scrollX, info.point.y - window.scrollY)) adauga(b);
              setTimeout(() => { tocmaATras.current = false; }, 50);
            }}
            onClick={() => { if (!tocmaATras.current) adauga(b); }}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); adauga(b); } }}>
            <Piesa b={b} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
