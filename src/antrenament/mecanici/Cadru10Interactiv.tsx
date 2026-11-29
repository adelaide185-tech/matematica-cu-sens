"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { tranzitie } from "@/jocuri/miscare";

/**
 * Cadrul de 10 interactiv (clasa I, trecerea peste 10).
 * Adunare: copilul atinge căsuțele goale ca să pună bulinele al doilea termen; vede cum se umple întâi zecea.
 * Scădere: copilul atinge bulinele ca să le taie; vede cum coboară întâi la 10.
 * Sub cadre apare descompunerea (ex. 6 = 1 + 5) și egalitățile intermediare (9 + 1 = 10, 10 + 5 = 15).
 *
 * Bulinele sunt sprijin: copilul scrie singur rezultatul. Rezultatul final din desen apare abia după „Verifică” (`rezolvat`).
 */

const ROSU = "#e0483e";
const ALBASTRU = "#2f6fd1";
const GALBEN = "#f9c50f";

export function Cadru10Interactiv({ a, op, lipsa, cadre, indiciu, rezolvat }: {
  a: number;
  op: "+" | "−";
  lipsa?: boolean;
  cadre: 1 | 2;
  indiciu: number;
  rezolvat: boolean;
}) {
  const redus = useReducedMotion();
  const max = cadre * 10;
  // adunare: câte buline a pus copilul; scădere: câte a tăiat
  const [k, setK] = useState(0);

  const atinge = (i: number) => {
    if (op === "+") {
      if (i < a) return; // bulinele primului termen nu se mută
      const pana = i - a + 1;
      setK(k === pana ? pana - 1 : pana);
    } else {
      if (i >= a) return;
      const taiate = a - i;
      setK(k === taiate ? taiate - 1 : taiate);
    }
  };

  const plin = (i: number) => (op === "+" ? i < a + k : i < a);
  const pus = (i: number) => op === "+" && i >= a && i < a + k;
  const taiat = (i: number) => op === "−" && i >= a - k && i < a;
  const culoare = (i: number) => {
    if (!plin(i)) return "transparent";
    if (op === "+" && pus(i)) return indiciu >= 1 && i < 10 && a < 10 ? GALBEN : ALBASTRU;
    return ROSU;
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap justify-center gap-4">
        {Array.from({ length: cadre }, (_, c) => (
          <svg key={c} viewBox="0 0 250 104" className="w-[250px] max-w-full" role="group"
            aria-label={c === 0 ? "Primul cadru de 10" : "Al doilea cadru de 10"}>
            {Array.from({ length: 10 }, (_, j) => {
              const i = c * 10 + j;
              const x = 2 + (j % 5) * 49;
              const y = 2 + Math.floor(j / 5) * 50;
              const activ = op === "+" ? i >= a && i < max : i < a;
              return (
                <g key={j}
                  {...(activ && {
                    role: "button",
                    tabIndex: 0,
                    "aria-label": op === "+" ? `Căsuța ${i + 1}${pus(i) ? ", are bulină" : ", goală"}` : `Bulina ${i + 1}${taiat(i) ? ", tăiată" : ""}`,
                    onClick: () => atinge(i),
                    onKeyDown: (e: React.KeyboardEvent) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        atinge(i);
                      }
                    },
                    style: { cursor: "pointer" },
                  })}>
                  <rect x={x} y={y} width="48" height="48" fill={activ && op === "+" && !pus(i) ? "#f6f2ff" : "#fff"} stroke="#6a59a7" strokeWidth="2" />
                  <motion.circle cx={x + 24} cy={y + 24} stroke={plin(i) ? "#0003" : "none"}
                    initial={false} animate={{ r: plin(i) ? 17 : 0, fill: culoare(i) }}
                    transition={redus ? { duration: 0 } : tranzitie("scurt")} />
                  {taiat(i) && (
                    <motion.line x1={x + 8} y1={y + 40} x2={x + 40} y2={y + 8} stroke="#555" strokeWidth="4"
                      initial={redus ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={tranzitie("scurt")} />
                  )}
                </g>
              );
            })}
          </svg>
        ))}
      </div>
      <p className="mt-2 text-center text-sm text-gray-600">
        {op === "+" ? "Atinge căsuțele goale ca să pui buline. Atinge ultima bulină ca s-o iei înapoi." : "Atinge bulinele ca să le tai. Atinge ultima bulină tăiată ca s-o pui la loc."}
      </p>
      <Pasi a={a} op={op} lipsa={lipsa} k={k} rezolvat={rezolvat} />
    </div>
  );
}

/** Descompunerea și egalitățile intermediare, calculate din ce a pus copilul. */
function Pasi({ a, op, lipsa, k, rezolvat }: { a: number; op: "+" | "−"; lipsa?: boolean; k: number; rezolvat: boolean }) {
  if (k === 0) return null;
  /** rezultatul pe care trebuie să-l găsească singur: ascuns până la „Verifică” */
  const R = ({ v }: { v: number }) => <span className={rezolvat ? "text-verde" : ""}>{rezolvat ? v : "?"}</span>;
  const Eg = ({ children, final }: { children: React.ReactNode; final?: boolean }) => (
    <div className={`rounded-xl px-3 py-1 text-xl font-bold sm:text-2xl ${final ? "bg-galben-deschis text-mov-inchis" : "bg-hartie text-cerneala"}`}>{children}</div>
  );
  const Cutie = ({ v, c }: { v: number; c: string }) => (
    <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border-2 px-1 text-xl font-bold" style={{ borderColor: c, color: c }}>{v}</span>
  );

  if (op === "+") {
    const total = a + k;
    const pana10 = 10 - a;
    const trece = a < 10 && total > 10;
    return (
      <div className="mt-3 flex flex-col items-center gap-2" aria-live="polite">
        {trece && !lipsa && (
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Cutie v={k} c={ALBASTRU} /> = <Cutie v={pana10} c="#b38900" /> + <Cutie v={k - pana10} c={ALBASTRU} />
            <span className="text-gray-600">(întâi până la 10, apoi restul)</span>
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-2">
          {trece && (
            <>
              <Eg>{a} + {pana10} = 10</Eg>
              {lipsa ? <Eg>10 + {k - pana10} = {total}</Eg> : <Eg final>10 + {k - pana10} = <R v={total} /></Eg>}
            </>
          )}
          {/* la „a + ? = n” necunoscutul e câte buline a pus; la „a + b = ?” e totalul */}
          {lipsa ? <Eg final>{a} + <R v={k} /> = {total}</Eg> : !trece && <Eg final>{a} + {k} = <R v={total} /></Eg>}
        </div>
      </div>
    );
  }
  const rest = a - k;
  const pana10 = a - 10;
  const trece = a > 10 && rest < 10;
  return (
    <div className="mt-3 flex flex-col items-center gap-2" aria-live="polite">
      {trece && (
        <div className="flex items-center gap-2 text-lg font-semibold">
          <Cutie v={k} c={ROSU} /> = <Cutie v={pana10} c="#b38900" /> + <Cutie v={k - pana10} c={ROSU} />
          <span className="text-gray-600">(întâi până la 10, apoi restul)</span>
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        {trece ? (
          <>
            <Eg>{a} − {pana10} = 10</Eg>
            <Eg final>10 − {k - pana10} = <R v={rest} /></Eg>
          </>
        ) : (
          <Eg final>{a} − {k} = <R v={rest} /></Eg>
        )}
      </div>
    </div>
  );
}
