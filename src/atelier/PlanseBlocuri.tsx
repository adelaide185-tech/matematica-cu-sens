"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { tranzitie } from "@/jocuri/miscare";

/**
 * Planșa cu blocuri în baza 10 (sute / zeci / unități), cu schimburi:
 *  - copilul TRAGE blocuri din tavă pe planșă (sau le atinge);
 *  - „10 unități → 1 zece” (trecerea peste ordin la adunare) și „1 zece → 10 unități” (împrumutul la scădere);
 *  - la scădere, atinge blocurile ca să le „ia” (rămân tăiate, ca pe caiet).
 * Moduri: „liber”, „construieste” (formează un număr), „adunare” (pornești cu a, adaugi b),
 *         „scadere” (pornești cu a, iei b).
 * Valoarea raportată: numărul de pe planșă, doar când e „curat” (cel mult 9 pe fiecare ordin); altfel null.
 */
export type ModPlansa = "liber" | "construieste" | "adunare" | "scadere";
type Ord = "s" | "z" | "u";
const ORD: { k: Ord; nume: string; v: number; culoare: string }[] = [
  { k: "s", nume: "Sute", v: 100, culoare: "#e0483e" },
  { k: "z", nume: "Zeci", v: 10, culoare: "#2f6fd1" },
  { k: "u", nume: "Unități", v: 1, culoare: "#f2a20c" },
];
const UNU: Record<Ord, string> = { s: "o sută", z: "o zece", u: "o unitate" };
const desc = (n: number) => ({ s: Math.floor(n / 100), z: Math.floor(n / 10) % 10, u: n % 10 });

export function PlanseBlocuri({ mod, a = 0, cuSute, onValoare, indiciu = 0 }: {
  mod: ModPlansa; a?: number; cuSute?: boolean; onValoare?: (v: number | null) => void; indiciu?: number;
}) {
  const initial = mod === "adunare" || mod === "scadere" ? desc(a) : { s: 0, z: 0, u: 0 };
  const [c, setC] = useState(initial);
  const [luate, setLuate] = useState({ s: 0, z: 0, u: 0 });
  const [ultim, setUltim] = useState<string | null>(null);
  const zone = useRef<Record<Ord, HTMLDivElement | null>>({ s: null, z: null, u: null });
  const plansa = useRef<HTMLDivElement>(null);
  const tras = useRef(false);
  const ordine = ORD.filter((o) => o.k !== "s" || cuSute || a >= 100);

  useEffect(() => { setC(mod === "adunare" || mod === "scadere" ? desc(a) : { s: 0, z: 0, u: 0 }); setLuate({ s: 0, z: 0, u: 0 }); }, [mod, a]);
  const ramase = { s: c.s - luate.s, z: c.z - luate.z, u: c.u - luate.u };
  const total = ramase.s * 100 + ramase.z * 10 + ramase.u;
  const curat = ramase.u <= 9 && ramase.z <= 9 && ramase.s <= 9;
  useEffect(() => onValoare?.(curat ? total : null), [curat, total, onValoare]);

  const adauga = (k: Ord) => { if (mod === "scadere") return; setC((x) => (x[k] >= 19 ? x : { ...x, [k]: x[k] + 1 })); };
  const atinge = (k: Ord) => {
    if (mod === "scadere") setLuate((l) => (l[k] < c[k] ? { ...l, [k]: l[k] + 1 } : l));
    else if (mod !== "adunare" || c[k] > initial[k]) setC((x) => ({ ...x, [k]: Math.max(0, x[k] - 1) }));
  };
  const reface = (k: Ord) => setLuate((l) => ({ ...l, [k]: Math.max(0, l[k] - 1) }));
  // schimburile scot întâi blocurile „luate” din socoteală, ca să nu schimbăm ce am tăiat deja
  const grupeaza = (mic: Ord, mare: Ord) => {
    if (ramase[mic] < 10) return;
    setC((x) => ({ ...x, [mic]: x[mic] - 10, [mare]: x[mare] + 1 }));
    setUltim(`10 ${mic === "u" ? "unități" : "zeci"} → 1 ${mare === "z" ? "zece" : "sută"}`);
  };
  const sparge = (mare: Ord, mic: Ord) => {
    if (ramase[mare] < 1) return;
    setC((x) => ({ ...x, [mare]: x[mare] - 1, [mic]: x[mic] + 10 }));
    setUltim(`1 ${mare === "z" ? "zece" : "sută"} → 10 ${mic === "u" ? "unități" : "zeci"}`);
  };
  const zonaDe = (px: number, py: number): Ord | null => {
    for (const o of ordine) {
      const r = zone.current[o.k]?.getBoundingClientRect();
      if (r && px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) return o.k;
    }
    const r = plansa.current?.getBoundingClientRect();
    return r && px >= r.left && px <= r.right && py >= r.top && py <= r.bottom ? "u" : null;
  };

  return (
    <div className="w-full select-none">
      <div ref={plansa} className="grid gap-2 rounded-2xl bg-hartie p-2 shadow-inner" style={{ gridTemplateColumns: `repeat(${ordine.length}, minmax(0, 1fr))` }}>
        {ordine.map((o) => (
          <div key={o.k} ref={(el) => { zone.current[o.k] = el; }} className="min-h-48 rounded-xl border-2 border-dashed p-2" style={{ borderColor: `${o.culoare}66` }}>
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-sm font-bold" style={{ color: o.culoare }}>{o.nume}</span>
              <span className={`text-2xl font-bold tabular-nums ${ramase[o.k] > 9 ? "text-red-600" : ""}`}>{ramase[o.k]}</span>
            </div>
            <div className="flex flex-wrap content-start gap-1">
              <AnimatePresence initial={false}>
                {Array.from({ length: c[o.k] }, (_, i) => {
                  const luat = i >= c[o.k] - luate[o.k];
                  return (
                    <motion.button key={`${o.k}${i}`} type="button" layout initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: luat ? 0.35 : 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={tranzitie("scurt")}
                      onClick={() => (luat ? reface(o.k) : atinge(o.k))} aria-label={luat ? `pune înapoi ${UNU[o.k]}` : mod === "scadere" ? `ia ${UNU[o.k]}` : `scoate ${UNU[o.k]}`}
                      className="relative">
                      <Bloc k={o.k} culoare={o.culoare} />
                      {luat && <span className="absolute inset-0 flex items-center justify-center text-2xl font-black text-red-600" aria-hidden>✕</span>}
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {ordine.some((o) => o.k === "z") && ramase.u >= 10 && <Schimb onClick={() => grupeaza("u", "z")} evidentiat>10 unități → 1 zece</Schimb>}
        {ordine.some((o) => o.k === "s") && ramase.z >= 10 && <Schimb onClick={() => grupeaza("z", "s")} evidentiat>10 zeci → 1 sută</Schimb>}
        {mod !== "adunare" && mod !== "construieste" && ramase.z >= 1 && <Schimb onClick={() => sparge("z", "u")}>Sparge 1 zece → 10 unități</Schimb>}
        {mod !== "adunare" && mod !== "construieste" && ordine.some((o) => o.k === "s") && ramase.s >= 1 && <Schimb onClick={() => sparge("s", "z")}>Sparge 1 sută → 10 zeci</Schimb>}
      </div>
      {ultim && <p className="mt-1 text-center text-sm font-semibold text-mov">Ai schimbat: {ultim}</p>}

      {mod !== "scadere" && (
        <div className="mt-3 rounded-2xl bg-galben-deschis p-3">
          <p className="mb-2 text-center text-sm font-semibold text-gray-700">Trage un bloc pe planșă (sau atinge-l):</p>
          <div className="flex flex-wrap items-end justify-center gap-6">
            {ordine.map((o) => (
              <motion.div key={o.k} drag dragSnapToOrigin whileDrag={{ scale: 1.1, zIndex: 30 }} role="button" tabIndex={0} aria-label={`adaugă ${UNU[o.k]}`}
                className="flex cursor-grab touch-none flex-col items-center rounded-xl p-2 hover:bg-white/60 active:cursor-grabbing"
                onDragStart={() => { tras.current = true; }}
                onDragEnd={(_, info) => {
                  if (zonaDe(info.point.x - window.scrollX, info.point.y - window.scrollY)) adauga(o.k);
                  setTimeout(() => { tras.current = false; }, 50);
                }}
                onClick={() => { if (!tras.current) adauga(o.k); }}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); adauga(o.k); } }}>
                <Bloc k={o.k} culoare={o.culoare} />
                <span className="mt-1 text-xs font-bold" style={{ color: o.culoare }}>{o.k === "s" ? "1 sută" : o.k === "z" ? "1 zece" : "1 unitate"}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <p className="mt-3 text-center text-xl">
        Pe planșă: <b className="tabular-nums">{total}</b>
        {!curat && <span className="block text-base font-semibold text-red-600">Ai mai mult de 9 pe un ordin — fă un schimb ca să poți citi numărul!</span>}
        {indiciu >= 1 && curat && <span className="block text-base text-gray-600">{ramase.s ? `${ramase.s} sute, ` : ""}{ramase.z} zeci și {ramase.u} unități</span>}
      </p>
    </div>
  );
}

function Schimb({ onClick, children, evidentiat }: { onClick: () => void; children: React.ReactNode; evidentiat?: boolean }) {
  return (
    <motion.button type="button" onClick={onClick} initial={{ scale: 0.9 }} animate={{ scale: 1 }}
      className={`min-h-12 rounded-2xl px-4 font-bold shadow active:scale-95 ${evidentiat ? "bg-verde text-white" : "bg-mov-deschis text-mov"}`}>
      🔁 {children}
    </motion.button>
  );
}

export function Bloc({ k, culoare }: { k: Ord; culoare: string }) {
  if (k === "u") return <svg width="22" height="22" aria-hidden><rect x="1" y="1" width="20" height="20" rx="3" fill={culoare} stroke="#0005" /></svg>;
  if (k === "z") return <svg width="22" height="110" aria-hidden>{Array.from({ length: 10 }, (_, i) => <rect key={i} x="1" y={1 + i * 10.8} width="20" height="10.8" fill={culoare} stroke="#0004" />)}</svg>;
  return (
    <svg width="110" height="110" aria-hidden>
      <rect x="1" y="1" width="108" height="108" fill={culoare} stroke="#0005" />
      {Array.from({ length: 9 }, (_, i) => <g key={i}><line x1={1 + (i + 1) * 10.8} y1="1" x2={1 + (i + 1) * 10.8} y2="109" stroke="#0003" /><line y1={1 + (i + 1) * 10.8} x1="1" y2={1 + (i + 1) * 10.8} x2="109" stroke="#0003" /></g>)}
    </svg>
  );
}
