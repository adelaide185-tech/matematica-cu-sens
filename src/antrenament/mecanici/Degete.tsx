"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { atingeDeget, atingeMare, dinMaini, inMaini, valoareMana, type Maini, type Mana } from "@/motor/fingerMath";

/**
 * Finger Math: două mâini văzute de sus (palmele pe masă), ca în fața copilului.
 * Stânga = zecile (mare = 50, degete = 10), dreapta = unitățile (mare = 5, degete = 1).
 * Degetele ridicate sunt colorate și lungi; cele coborâte sunt scurte și gri.
 */

const CULOARE = { zeci: "#2f6fd1", unitati: "#f2a20c" } as const;
const PIELE = "#f6d9c0";
const CONTUR = "#7a5a46";

/** Poziții pentru mâna dreaptă (degetul mare în stânga, spre centru); mâna stângă e în oglindă. */
const DEGETE = [
  { x: 62, lung: 92 }, // arătător
  { x: 92, lung: 104 }, // mijlociu
  { x: 122, lung: 96 }, // inelar
  { x: 150, lung: 76 }, // mic
] as const;

interface ManaProps {
  m: Mana;
  zeci: boolean;
  interactiv: boolean;
  indiciu: number;
  onSchimba?: (m: Mana) => void;
}

function ManaSVG({ m, zeci, interactiv, indiciu, onSchimba }: ManaProps) {
  const culoare = zeci ? CULOARE.zeci : CULOARE.unitati;
  const unit = zeci ? 10 : 1;
  const tasta = (f: () => void) => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      f();
    }
  };
  const btn = (eticheta: string, f: () => void) =>
    interactiv
      ? { role: "button", tabIndex: 0, "aria-label": eticheta, onClick: f, onKeyDown: tasta(f), style: { cursor: "pointer" } }
      : {};

  return (
    <svg viewBox="-22 0 222 240" className="h-auto w-full max-w-[220px]" role="img"
      aria-label={`Mâna ${zeci ? "stângă (zeci)" : "dreaptă (unități)"}: ${valoareMana(m) * unit}`}>
      {/* oglindim mâna stângă, ca degetul mare să fie spre centru la ambele */}
      <g transform={zeci ? "translate(170,0) scale(-1,1)" : undefined}>
        {/* palma */}
        <rect x="45" y="122" width="125" height="100" rx="38" fill={PIELE} stroke={CONTUR} strokeWidth="3" />
        {/* degetele mici */}
        {DEGETE.map((d, i) => {
          const sus = i < m.degete;
          const lung = sus ? d.lung : 34;
          const nr = (i + 1) as 1 | 2 | 3 | 4;
          return (
            <g key={i} {...btn(`${zeci ? "Zeci" : "Unități"}: degetul ${i + 1} (${unit})`, () => onSchimba?.(atingeDeget(m, nr)))}>
              <rect x={d.x} y={132 - lung} width="26" height={lung + 14} rx="13"
                fill={sus ? culoare : "#d9d4cf"} stroke={CONTUR} strokeWidth="3" />
              {sus && <rect x={d.x + 5} y={136 - lung} width="16" height="14" rx="7" fill="#fff" opacity="0.65" />}
              {indiciu >= 1 && (
                <text x={d.x + 13} y={124 - lung} textAnchor="middle" fontSize="15" fontWeight="700" fill={sus ? culoare : "#9a948e"}
                  transform={zeci ? `translate(${2 * (d.x + 13)},0) scale(-1,1)` : undefined}>{unit}</text>
              )}
            </g>
          );
        })}
        {/* degetul mare, înclinat spre centru */}
        <g {...btn(`${zeci ? "Zeci" : "Unități"}: degetul mare (${5 * unit})`, () => onSchimba?.(atingeMare(m)))}>
          <rect x="22" y={m.mare ? 120 : 150} width="30" height={m.mare ? 85 : 55} rx="15"
            transform={`rotate(${m.mare ? -28 : -10} 52 205)`}
            fill={m.mare ? culoare : "#d9d4cf"} stroke={CONTUR} strokeWidth="3" />
          {indiciu >= 1 && (() => {
            const tx = m.mare ? -4 : 22;
            const ty = m.mare ? 128 : 140;
            return (
              <text x={tx} y={ty} textAnchor="middle" fontSize="15" fontWeight="700" fill={m.mare ? culoare : "#9a948e"}
                transform={zeci ? `translate(${2 * tx},0) scale(-1,1)` : undefined}>{5 * unit}</text>
            );
          })()}
        </g>
      </g>
    </svg>
  );
}

export function MainiFingerMath({ maini, interactiv = false, indiciu = 0, doarDreapta = false, arataNumar = false, onSchimba }: {
  maini: Maini;
  interactiv?: boolean;
  indiciu?: number;
  /** pentru numerele 0–9 la început: doar mâna unităților */
  doarDreapta?: boolean;
  arataNumar?: boolean;
  onSchimba?: (m: Maini) => void;
}) {
  const vz = valoareMana(maini.stanga) * 10;
  const vu = valoareMana(maini.dreapta);
  return (
    <div className="w-full">
      <div className={`mx-auto grid max-w-lg items-end gap-2 ${doarDreapta ? "grid-cols-1 justify-items-center" : "grid-cols-2"}`}>
        {!doarDreapta && (
          <div className="flex flex-col items-center">
            <ManaSVG m={maini.stanga} zeci interactiv={interactiv} indiciu={indiciu}
              onSchimba={(s) => onSchimba?.({ ...maini, stanga: s })} />
            <div className="text-lg font-bold" style={{ color: CULOARE.zeci }}>Zeci{indiciu >= 2 && ` · ${vz}`}</div>
          </div>
        )}
        <div className="flex flex-col items-center">
          <ManaSVG m={maini.dreapta} zeci={false} interactiv={interactiv} indiciu={indiciu}
            onSchimba={(d) => onSchimba?.({ ...maini, dreapta: d })} />
          <div className="text-lg font-bold" style={{ color: CULOARE.unitati }}>Unități{indiciu >= 2 && ` · ${vu}`}</div>
        </div>
      </div>
      {arataNumar && (
        <div className="mt-3 text-center text-5xl font-bold text-mov-inchis" aria-live="polite">
          {doarDreapta ? vu : `${vz} + ${vu} = ${vz + vu}`}
        </div>
      )}
    </div>
  );
}

const ROSU_SUTE = "#e0483e";

/** Sutele, ca jetoane de 100 (clasa a II-a, numerele 10–999): mâinile arată doar zecile și unitățile. */
export function JetoaneSute({ sute, indiciu = 0, onSchimba, max = 9 }: { sute: number; indiciu?: number; onSchimba?: (s: number) => void; max?: number }) {
  return (
    <div className="mb-3 flex flex-col items-center">
      <div className="flex min-h-14 flex-wrap items-center justify-center gap-1.5" aria-label={`Sute: ${sute} ${sute === 1 ? "jeton" : "jetoane"} de 100`}>
        {onSchimba && (
          <button type="button" onClick={() => onSchimba(Math.max(0, sute - 1))} disabled={!sute} aria-label="scoate un jeton de 100"
            className="h-12 w-12 rounded-xl bg-white text-2xl font-bold text-mov shadow disabled:opacity-40">−</button>
        )}
        {sute === 0 && <span className="px-2 text-gray-400">nicio sută</span>}
        {Array.from({ length: sute }, (_, i) => (
          <span key={i} className="flex h-12 w-14 items-center justify-center rounded-lg text-lg font-black text-white shadow" style={{ background: ROSU_SUTE }}>100</span>
        ))}
        {onSchimba && (
          <button type="button" onClick={() => onSchimba(Math.min(max, sute + 1))} disabled={sute >= max} aria-label="adaugă un jeton de 100"
            className="h-12 w-12 rounded-xl bg-white text-2xl font-bold text-mov shadow disabled:opacity-40">+</button>
        )}
      </div>
      <div className="text-lg font-bold" style={{ color: ROSU_SUTE }}>Sute{indiciu >= 2 && ` · ${sute * 100}`}</div>
    </div>
  );
}

/** Afișare fixă: „Ce număr arată mâinile?” (de la 100 în sus, cu jetoanele sutelor). */
export function DegeteAfisate({ valoare, indiciu, doarDreapta }: { valoare: number; indiciu: number; doarDreapta?: boolean }) {
  if (valoare >= 100) {
    return (
      <div className="w-full">
        <JetoaneSute sute={Math.floor(valoare / 100)} indiciu={indiciu} />
        <MainiFingerMath maini={inMaini(valoare % 100)} indiciu={indiciu} />
      </div>
    );
  }
  return <MainiFingerMath maini={inMaini(valoare)} indiciu={indiciu} doarDreapta={doarDreapta} />;
}

/** Interactiv: copilul ridică degetele; raportează numărul prin onValoare. */
export function DegeteInteractive({ indiciu, doarDreapta, cuSute, onValoare, initial = 0, arataNumar = false }: {
  indiciu: number;
  doarDreapta?: boolean;
  /** sutele se pun cu jetoane de 100 (numerele 10–999) */
  cuSute?: boolean;
  onValoare?: (v: number) => void;
  initial?: number;
  arataNumar?: boolean;
}) {
  const [m, setM] = useState<Maini>(() => inMaini(initial % 100));
  const [sute, setSute] = useState(cuSute ? Math.floor(initial / 100) : 0);
  const total = sute * 100 + dinMaini(m);
  useEffect(() => onValoare?.(total), [total, onValoare]);
  return (
    <div className="w-full">
      {cuSute && <JetoaneSute sute={sute} indiciu={indiciu} onSchimba={setSute} />}
      <MainiFingerMath maini={m} interactiv indiciu={indiciu} doarDreapta={doarDreapta} arataNumar={arataNumar} onSchimba={setM} />
      <p className="mt-2 text-center text-sm text-gray-600">Atinge degetele ca să le ridici sau să le cobori.{cuSute ? " Sutele le pui cu + și − la jetoanele roșii." : ""}</p>
    </div>
  );
}
