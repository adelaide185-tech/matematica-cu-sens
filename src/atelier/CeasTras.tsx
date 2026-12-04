"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ceas cu ace pe care copilul le TRAGE cu degetul/mouse-ul (ca pe un ceas adevărat):
 *  - acul mare (minute) se fixează din `pas` în `pas` minute; când trece de 12, acul mic avansează o oră;
 *  - acul mic (ore) se poate trage separat.
 * Butoanele de dedesubt rămân pentru tastatură și pentru cine nu poate trage.
 * Valoarea raportată: minute de la ora 12 (0–719).
 */
export function CeasTras({ pas = 5, onValoare, indiciu = 0, initial = 0, marime = 280 }: {
  pas?: number; onValoare?: (v: number) => void; indiciu?: number; initial?: number; marime?: number;
}) {
  const [t, setT] = useState(((initial % 720) + 720) % 720);
  const trage = useRef<"m" | "h" | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => onValoare?.(t), [t, onValoare]);

  const h = Math.floor(t / 60) || 12;
  const m = t % 60;
  const ungMin = m * 6;
  const ungOra = (t / 60) * 30;

  const unghiDin = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    return ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360;
  };
  const muta = (e: React.PointerEvent) => {
    if (!trage.current) return;
    const a = unghiDin(e);
    if (trage.current === "m") {
      const mNou = (Math.round(a / 6 / pas) * pas) % 60;
      setT((x) => {
        const mVechi = x % 60;
        let ore = Math.floor(x / 60);
        if (mVechi >= 45 && mNou < 15) ore += 1; // a trecut de 12 înainte
        else if (mVechi < 15 && mNou >= 45) ore -= 1; // a trecut de 12 înapoi
        return (((ore * 60 + mNou) % 720) + 720) % 720;
      });
    } else {
      const ora = Math.round(a / 30) % 12;
      setT((x) => ora * 60 + (x % 60));
    }
  };
  const incepe = (fel: "m" | "h") => (e: React.PointerEvent) => {
    trage.current = fel;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    e.preventDefault();
  };
  const termina = () => { trage.current = null; };
  const adauga = (min: number) => setT((x) => (((x + min) % 720) + 720) % 720);

  const R = 110;
  return (
    <div className="flex flex-col items-center gap-3">
      <svg ref={svg} viewBox="0 0 240 240" width={marime} height={marime} className="touch-none select-none" role="img"
        aria-label={`Ceas: ${h}:${String(m).padStart(2, "0")}. Trage acul mare pentru minute și acul mic pentru ore.`}
        onPointerMove={muta} onPointerUp={termina} onPointerCancel={termina} onPointerLeave={termina}>
        <circle cx="120" cy="120" r={R} fill="#fffaf1" stroke="#4f4183" strokeWidth="6" />
        {Array.from({ length: 60 }, (_, i) => {
          const a = (i * 6 * Math.PI) / 180;
          const lung = i % 5 === 0 ? 12 : 5;
          return <line key={i} x1={120 + Math.sin(a) * (R - 4)} y1={120 - Math.cos(a) * (R - 4)} x2={120 + Math.sin(a) * (R - 4 - lung)} y2={120 - Math.cos(a) * (R - 4 - lung)} stroke="#2b2540" strokeWidth={i % 5 === 0 ? 3 : 1.2} />;
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const a = ((i + 1) * 30 * Math.PI) / 180;
          return <text key={i} x={120 + Math.sin(a) * (R - 30)} y={120 - Math.cos(a) * (R - 30) + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill="#2b2540">{i + 1}</text>;
        })}
        {indiciu >= 1 && Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return <text key={`m${i}`} x={120 + Math.sin(a) * (R + 2)} y={120 - Math.cos(a) * (R + 2) + 4} textAnchor="middle" fontSize="9" fontWeight="700" fill="#2f6fd1">{String(i * 5).padStart(2, "0")}</text>;
        })}
        {/* acul mic (ore) */}
        <g transform={`rotate(${ungOra} 120 120)`} style={{ cursor: "grab" }} onPointerDown={incepe("h")}>
          <line x1="120" y1="128" x2="120" y2="62" stroke="#e07a1f" strokeWidth="10" strokeLinecap="round" />
          <circle cx="120" cy="66" r="16" fill="#e07a1f" opacity="0.18" />
        </g>
        {/* acul mare (minute) */}
        <g transform={`rotate(${ungMin} 120 120)`} style={{ cursor: "grab" }} onPointerDown={incepe("m")}>
          <line x1="120" y1="132" x2="120" y2="28" stroke="#4f4183" strokeWidth="6" strokeLinecap="round" />
          <circle cx="120" cy="34" r="16" fill="#6a59a7" opacity="0.22" />
        </g>
        <circle cx="120" cy="120" r="7" fill="#2b2540" />
      </svg>
      {indiciu >= 2 && <div className="rounded-xl bg-mov-deschis px-4 py-1 text-2xl font-bold tabular-nums text-mov-inchis">{h}:{String(m).padStart(2, "0")}</div>}
      <div className="flex flex-wrap justify-center gap-2" aria-label="Butoane pentru ace">
        <Btn onClick={() => adauga(-60)}>ora −1</Btn>
        <Btn onClick={() => adauga(60)}>ora +1</Btn>
        {pas < 60 && <><Btn onClick={() => adauga(-pas)}>−{pas} min</Btn><Btn onClick={() => adauga(pas)}>+{pas} min</Btn></>}
      </div>
      <p className="text-sm text-gray-600">Trage <b style={{ color: "#4f4183" }}>acul mare</b> pentru minute și <b style={{ color: "#e07a1f" }}>acul mic</b> pentru ore.</p>
    </div>
  );
}

function Btn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return <button type="button" onClick={onClick} className="min-h-12 rounded-xl bg-mov-deschis px-3 font-bold text-mov active:scale-95">{children}</button>;
}
