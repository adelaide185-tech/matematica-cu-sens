"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { tranzitie } from "@/jocuri/miscare";

/**
 * Modelul în bare (metoda Singapore), DESENAT de copil.
 *  Pasul 1 — Desenează: copilul trage de capătul fiecărui segment cunoscut până are lungimea potrivită
 *            (segmentele „?” se desenează singure, după ce copilul a pus datele cunoscute).
 *  Pasul 2 — Calculează: modelul e corect; copilul scrie numărul de sub „?”.
 * Valoarea raportată (onValoare) = numărul scris la pasul 2 (null până atunci).
 */
export interface ParteBara { valoare: number; ascuns?: boolean; culoare?: string; eticheta?: string }
export interface RandBara { eticheta: string; parti: ParteBara[]; total?: { valoare: number; ascuns?: boolean } }

const PALETA = ["#8fb3ef", "#7fc6a4", "#f9c50f", "#f4a6a0", "#c9b6e8"];
const L_ETICHETA = 96;
const L_ZONA = 560;
const H_RAND = 50;
const SPATIU = 46;

export function ModelBare({ randuri, onValoare, indiciu = 0, onModelCorect, faraCalcul = false }: {
  randuri: RandBara[]; onValoare?: (v: number | null) => void; indiciu?: number; onModelCorect?: () => void; faraCalcul?: boolean;
}) {
  const lungimeRand = (r: RandBara) => r.total && !r.total.ascuns ? r.total.valoare : r.parti.reduce((t, p) => t + p.valoare, 0);
  const max = Math.max(...randuri.map(lungimeRand), 1);
  const pasSnap = max <= 100 ? 1 : 10;
  const toleranta = max <= 20 ? 0 : max <= 100 ? Math.max(1, Math.round(max * 0.03)) : Math.round(max * 0.03);
  const scara = L_ZONA / (max * 1.08);
  const start = Math.max(pasSnap, Math.round((max * 0.18) / pasSnap) * pasSnap);

  // lungimile desenate de copil, pe segmentele cunoscute: cheie „rând-parte”
  const chei = useMemo(() => randuri.flatMap((r, i) => r.parti.map((p, j) => (!p.ascuns ? `${i}-${j}` : null)).filter(Boolean) as string[]), [randuri]);
  const [lung, setLung] = useState<Record<string, number>>(() => Object.fromEntries(chei.map((k) => [k, start])));
  const [scris, setScris] = useState("");
  const [activ, setActiv] = useState<string | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const trage = useRef<{ k: string; x0: number; l0: number } | null>(null);

  useEffect(() => { setLung(Object.fromEntries(chei.map((k) => [k, start]))); setScris(""); }, [chei, start]);

  const potrivit = (k: string) => {
    const [i, j] = k.split("-").map(Number);
    return Math.abs((lung[k] ?? 0) - randuri[i].parti[j].valoare) <= toleranta;
  };
  const corect = chei.every(potrivit);
  useEffect(() => { if (corect) onModelCorect?.(); }, [corect]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { onValoare?.(corect && scris !== "" ? Number(scris) : null); }, [corect, scris, onValoare]);

  const pxDin = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * (L_ETICHETA + L_ZONA + 30);
  };
  const seteaza = (k: string, v: number) => {
    const [i, j] = k.split("-").map(Number);
    const tinta = randuri[i].parti[j].valoare;
    let x = Math.max(pasSnap, Math.min(Math.round(max * 1.05), Math.round(v / pasSnap) * pasSnap));
    if (Math.abs(x - tinta) <= toleranta) x = tinta; // „lipește” pe valoarea corectă
    setLung((l) => ({ ...l, [k]: x }));
  };

  // geometria segmentelor
  const geom = randuri.map((r, i) => {
    let x = 0;
    const segs = r.parti.map((p, j) => {
      const k = `${i}-${j}`;
      let v = p.ascuns ? p.valoare : lung[k] ?? start;
      if (p.ascuns && r.total && !r.total.ascuns) {
        const cunoscute = r.parti.reduce((t, q, jj) => t + (q.ascuns ? 0 : lung[`${i}-${jj}`] ?? start), 0);
        v = Math.max(0, r.total.valoare - cunoscute);
      }
      const s = { k, p, x, w: v * scara, v, j };
      x += v * scara;
      return s;
    });
    return { r, segs, latime: x, y: 20 + i * (H_RAND + SPATIU) + SPATIU / 2 };
  });
  const H = 20 + randuri.length * (H_RAND + SPATIU) + 10;

  return (
    <div className="w-full select-none">
      <svg ref={svg} viewBox={`0 0 ${L_ETICHETA + L_ZONA + 30} ${H}`} className="mx-auto w-full max-w-3xl touch-none select-none" role="img"
        aria-label="Model în bare. Trage de cercul de la capătul fiecărui segment ca să-i potrivești lungimea."
        onPointerMove={(e) => {
          if (!trage.current) return;
          const dx = pxDin(e) - trage.current.x0;
          seteaza(trage.current.k, trage.current.l0 + dx / scara);
        }}
        onPointerUp={() => { trage.current = null; }} onPointerCancel={() => { trage.current = null; }}>
        {geom.map(({ r, segs, latime, y }, i) => (
          <g key={i}>
            <text x={L_ETICHETA - 10} y={y + H_RAND / 2 + 6} textAnchor="end" fontSize="17" fontWeight="800" fill="#2b2540">{r.eticheta}</text>
            {r.total && (() => {
              const w = r.total.ascuns ? latime : r.total.valoare * scara;
              const x0 = L_ETICHETA, x1 = L_ETICHETA + w, yb = y - 8;
              return (
                <g>
                  <path d={`M${x0} ${yb} q0 -10 10 -10 H${(x0 + x1) / 2 - 8} l8 -10 l8 10 H${x1 - 10} q10 0 10 10`} fill="none" stroke="#4f4183" strokeWidth="2.5" />
                  <text x={(x0 + x1) / 2} y={yb - 24} textAnchor="middle" fontSize="18" fontWeight="800" fill={r.total.ascuns ? "#e0483e" : "#4f4183"}>{r.total.ascuns ? "?" : r.total.valoare}</text>
                </g>
              );
            })()}
            {segs.map((s) => {
              const ok = s.p.ascuns || potrivit(s.k);
              const fill = s.p.ascuns ? "#ffffff" : s.p.culoare ?? PALETA[(i + s.j) % PALETA.length];
              const text = s.p.ascuns ? "?" : ok ? String(s.p.valoare) : indiciu >= 1 ? String(lung[s.k]) : "";
              return (
                <g key={s.k}>
                  <motion.rect initial={false} animate={{ width: Math.max(2, s.w) }} transition={{ duration: trage.current ? 0 : 0.15 }}
                    x={L_ETICHETA + s.x} y={y} height={H_RAND} rx="6" fill={fill} stroke={s.p.ascuns ? "#e0483e" : ok ? "#2e9e5b" : "#2b2540"}
                    strokeWidth={s.p.ascuns ? 3 : 2.5} strokeDasharray={s.p.ascuns ? "6 4" : undefined} />
                  <text x={L_ETICHETA + s.x + s.w / 2} y={y + H_RAND / 2 + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill={s.p.ascuns ? "#e0483e" : "#2b2540"}>{text}</text>
                  {s.p.eticheta && s.w > 40 && <text x={L_ETICHETA + s.x + s.w / 2} y={y + H_RAND + 17} textAnchor="middle" fontSize="13" fill="#555">{s.p.eticheta}</text>}
                  {!s.p.ascuns && (
                    <g style={{ cursor: "ew-resize" }} onPointerDown={(e) => {
                      trage.current = { k: s.k, x0: pxDin(e), l0: lung[s.k] ?? start };
                      setActiv(s.k);
                      (e.target as Element).setPointerCapture?.(e.pointerId);
                    }}>
                      <circle cx={L_ETICHETA + s.x + s.w} cy={y + H_RAND / 2} r="20" fill="transparent" />
                      <circle cx={L_ETICHETA + s.x + s.w} cy={y + H_RAND / 2} r="11" fill={ok ? "#2e9e5b" : "#6a59a7"} stroke="#fff" strokeWidth="3" />
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        ))}
      </svg>

      {/* reglaj fin + lista datelor de pus pe model */}
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {chei.map((k) => {
          const [i, j] = k.split("-").map(Number);
          const p = randuri[i].parti[j];
          const ok = potrivit(k);
          return (
            <div key={k} className={`flex items-center gap-1 rounded-2xl px-2 py-1 text-sm ${ok ? "bg-green-100" : activ === k ? "bg-mov-deschis ring-2 ring-mov" : "bg-hartie shadow"}`}>
              <span className="font-bold">{[randuri[i].eticheta, p.eticheta].filter(Boolean).join(" – ") || "Segment"}: {p.valoare}</span>
              {!ok && <>
                <button type="button" aria-label={`scurtează segmentul ${p.valoare}`} onClick={() => { setActiv(k); seteaza(k, (lung[k] ?? start) - pasSnap * (max > 30 ? 5 : 1)); }} className="h-10 w-10 rounded-xl bg-white text-xl font-bold text-mov">−</button>
                <button type="button" aria-label={`lungește segmentul ${p.valoare}`} onClick={() => { setActiv(k); seteaza(k, (lung[k] ?? start) + pasSnap * (max > 30 ? 5 : 1)); }} className="h-10 w-10 rounded-xl bg-white text-xl font-bold text-mov">+</button>
              </>}
              {ok && <span aria-hidden>✔</span>}
            </div>
          );
        })}
      </div>

      {!corect && <p className="mt-2 text-center text-gray-600">Trage de <b className="text-mov">cercul mov</b> de la capătul fiecărui segment până are lungimea potrivită. Segmentul devine verde când e bine.</p>}
      {corect && !faraCalcul && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={tranzitie("scurt")} className="mt-3 text-center">
          <p className="text-lg font-semibold text-green-800">✔ Modelul e corect! Acum calculează ce se află sub <span className="text-red-600">?</span></p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="text-3xl font-bold text-red-600">? =</span>
            <input inputMode="numeric" value={scris} onChange={(e) => setScris(e.target.value.replace(/\D/g, "").slice(0, 6))} aria-label="valoarea de sub semnul întrebării"
              className="h-tinta w-36 rounded-2xl border-4 border-dashed border-mov bg-hartie text-center text-4xl font-bold tabular-nums text-mov-inchis" />
          </div>
          <div className="mx-auto mt-2 grid max-w-xs grid-cols-6 gap-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((c) => (
              <button key={c} type="button" onClick={() => setScris((s) => (s + c).slice(0, 6))} className="h-12 rounded-xl bg-hartie text-xl font-bold shadow">{c}</button>
            ))}
            <button type="button" onClick={() => setScris((s) => s.slice(0, -1))} aria-label="șterge" className="col-span-2 h-12 rounded-xl bg-mov-deschis text-xl font-bold text-mov">⌫</button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
