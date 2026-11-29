"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { tranzitie } from "@/jocuri/miscare";

/**
 * Axa numerelor cu salturi: copilul pornește de la `start` și face salturi (+10, +1, −10, −1, sau salturi egale)
 * până ajunge la rezultat. Fiecare salt rămâne desenat ca un arc, ca pe caiet.
 * Valoarea raportată: unde a ajuns.
 */
export function AxaSalturi({ start, salturi, de, pana, onValoare, indiciu = 0, alegeStart = false }: {
  start: number; salturi: number[]; de?: number; pana?: number; onValoare?: (v: number) => void; indiciu?: number; alegeStart?: boolean;
}) {
  const [pornire, setPornire] = useState(start);
  const [lista, setLista] = useState<number[]>([]);
  useEffect(() => { setPornire(start); setLista([]); }, [start, salturi.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps
  const poz = lista.reduce((a, b) => a + b, pornire);
  useEffect(() => onValoare?.(poz), [poz, onValoare]);

  const mare = Math.max(...salturi.map(Math.abs)) >= 100;
  const lo = de ?? Math.max(0, Math.floor((Math.min(start, poz) - 5) / 10) * 10);
  const hi = pana ?? Math.max(lo + 20, Math.ceil((Math.max(start, poz) + 5) / 10) * 10);
  const W = 760, M = 30;
  const x = (v: number) => M + ((v - lo) / Math.max(1, hi - lo)) * (W - 2 * M);
  const pasMic = hi - lo <= 120 ? 1 : 10;
  const pasEticheta = hi - lo <= 30 ? 1 : hi - lo <= 120 ? 10 : hi - lo <= 300 ? 50 : 100;
  const iesit = poz < lo || poz > hi;

  let p = pornire;
  const arce = lista.map((s, i) => {
    const a = p; p += s;
    return { a, b: p, s, i };
  });

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${W} 170`} className="mx-auto w-full max-w-3xl select-none" role="img" aria-label={`Axa numerelor de la ${lo} la ${hi}. Ai pornit de la ${pornire} și ai ajuns la ${poz}.`}>
        <line x1={M - 10} y1="120" x2={W - M + 14} y2="120" stroke="#2b2540" strokeWidth="3" />
        <polygon points={`${W - M + 22},120 ${W - M + 10},113 ${W - M + 10},127`} fill="#2b2540" />
        {Array.from({ length: Math.floor((hi - lo) / pasMic) + 1 }, (_, i) => lo + i * pasMic).map((v) => {
          const major = v % pasEticheta === 0;
          return (
            <g key={v} onClick={alegeStart && !lista.length ? () => setPornire(v) : undefined} style={alegeStart && !lista.length ? { cursor: "pointer" } : undefined}>
              <line x1={x(v)} y1={major ? 108 : 114} x2={x(v)} y2={major ? 132 : 126} stroke="#2b2540" strokeWidth={major ? 2.5 : 1.2} />
              {major && <text x={x(v)} y="152" textAnchor="middle" fontSize="15" fontWeight="700" fill="#2b2540">{v}</text>}
            </g>
          );
        })}
        <AnimatePresence>
          {arce.map(({ a, b, s, i }) => {
            const x1 = x(a), x2 = x(b), h = Math.min(70, 18 + Math.abs(x2 - x1) * 0.5);
            const culoare = s > 0 ? "#2f6fd1" : "#e07a1f";
            return (
              <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={tranzitie("scurt")}>
                <motion.path d={`M${x1} 116 Q${(x1 + x2) / 2} ${116 - 2 * h} ${x2} 116`} fill="none" stroke={culoare} strokeWidth="3"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={tranzitie("mediu")} />
                <text x={(x1 + x2) / 2} y={116 - h - 4} textAnchor="middle" fontSize="13" fontWeight="800" fill={culoare}>{s > 0 ? `+${s}` : `−${-s}`}</text>
              </motion.g>
            );
          })}
        </AnimatePresence>
        <circle cx={x(pornire)} cy="120" r="8" fill="#6a59a7" />
        {!iesit && (
          <motion.g initial={false} animate={{ x: x(poz) }} transition={tranzitie("mediu")}>
            <text x="0" y="104" textAnchor="middle" fontSize="28" aria-hidden>🐸</text>
            <circle cx="0" cy="120" r="7" fill="#2e9e5b" />
          </motion.g>
        )}
      </svg>
      <div className="mt-1 text-center text-lg">
        Pornești de la <b>{pornire}</b>{lista.length > 0 && <> · salturi: <b>{lista.map((s) => (s > 0 ? `+${s}` : `−${-s}`)).join(" ")}</b></>}
        {(indiciu >= 1 || lista.length > 0) && <> · ești la <b className="tabular-nums text-verde">{poz}</b></>}
      </div>
      {alegeStart && !lista.length && <p className="text-center text-sm text-gray-600">Atinge un număr de pe axă ca să alegi de unde pornești.</p>}
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {salturi.map((s) => (
          <button key={s} type="button" onClick={() => setLista((l) => (l.length < 40 ? [...l, s] : l))}
            className={`h-tinta min-w-tinta rounded-2xl px-4 text-2xl font-bold text-white shadow active:scale-95 ${s > 0 ? "bg-albastru" : "bg-portocaliu"}`}>
            {s > 0 ? `+${s}` : `−${-s}`}
          </button>
        ))}
        <button type="button" onClick={() => setLista((l) => l.slice(0, -1))} disabled={!lista.length} className="h-tinta rounded-2xl bg-hartie px-4 text-lg font-bold text-mov shadow disabled:opacity-40">↶ Înapoi</button>
        <button type="button" onClick={() => setLista([])} disabled={!lista.length} className="h-tinta rounded-2xl bg-hartie px-4 text-lg font-bold text-mov shadow disabled:opacity-40">Șterge</button>
      </div>
      {mare && <p className="mt-1 text-center text-xs text-gray-500">Numere mari: axa arată din 10 în 10.</p>}
    </div>
  );
}
