"use client";

import { useEffect, useState } from "react";
import { pasiCompensare, PRIETENII_LUI_10, type DateCompensare } from "@/antrenament/subiecte/compensare";

/**
 * Calculul prin rotunjire, scris unul sub altul, cu căsuțe de completat.
 *  - interactiv: copilul completează fiecare pas; căsuța devine verde/roșie când e plină;
 *    rezultatul se raportează doar când toți pașii sunt corecți;
 *  - neinteractiv (fișe, sau pe ecran cu tastatura de jos): căsuțele goale sunt de completat pe hârtie,
 *    iar la `rezolvat` apar valorile (barem).
 */
type Camp = "rot" | "adaos" | "partial" | "final";

export function CalculCompensare({ d, interactiv = false, rezolvat = false, onValoare, indiciu = 0 }: {
  d: DateCompensare; interactiv?: boolean; rezolvat?: boolean; onValoare?: (v: number | null) => void; indiciu?: number;
}) {
  const { adaos, partial, final } = pasiCompensare(d);
  // rotunjire la zecea următoare: adăugăm prietenul lui 10 al cifrei unităților
  const u = d.b % 10;
  const laZece = d.rot % 100 !== 0 && u !== 0 && adaos === 10 - u;
  const corect: Record<Camp, number> = { rot: d.rot, adaos, partial, final };
  const [v, setV] = useState<Record<Camp, string>>({ rot: "", adaos: "", partial: "", final: "" });
  const ok = (c: Camp) => v[c] !== "" && Number(v[c]) === corect[c];
  const plin = (c: Camp) => v[c].length >= String(corect[c]).length;
  const pasiOk = ok("rot") && ok("adaos") && ok("partial");
  useEffect(() => {
    if (interactiv) onValoare?.(pasiOk && v.final !== "" ? Number(v.final) : null);
  }, [interactiv, pasiOk, v.final, onValoare]);

  const s = d.op === "+" ? "+" : "−";
  const inapoi = d.op === "+" ? "−" : "+";
  // indiciul 1 completează rotunjirea, indiciul 2 și rezultatul parțial
  const dat = (c: Camp) => rezolvat || (indiciu >= 1 && (c === "rot" || c === "adaos")) || (indiciu >= 2 && c === "partial");

  // funcție simplă (nu componentă), ca input-urile să nu se remonteze la fiecare tastă
  const casuta = (c: Camp, lat = 4) => {
    if (dat(c)) return <span className="inline-block min-w-[3ch] rounded-lg border-2 border-mov/40 bg-mov-deschis px-1 text-center text-mov-inchis">{corect[c]}</span>;
    if (!interactiv) return <span className="inline-block h-[1.3em] rounded-lg border-2 border-dashed border-mov/60 align-middle" style={{ width: `${lat}ch` }} aria-label="de completat" />;
    const stare = !plin(c) ? "border-mov/50" : ok(c) ? "border-green-600 bg-green-50" : "border-red-500 bg-red-50";
    return (
      <input inputMode="numeric" value={v[c]} aria-label={{ rot: "numărul rotunjit", adaos: "cât am adăugat", partial: "rezultatul cu numărul rotunjit", final: "rezultatul final" }[c]}
        onChange={(e) => setV((x) => ({ ...x, [c]: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
        className={`rounded-lg border-2 border-dashed bg-white text-center font-bold tabular-nums outline-none focus:ring-4 focus:ring-mov/30 ${stare}`}
        style={{ width: `${lat + 0.5}ch` }} />
    );
  };

  return (
    // pe ecran mare; pe fișă (în .fisa-mecanica) mai mic și fără rupere de rând
    <div className="mx-auto w-fit text-left text-[clamp(1.4rem,4vw,2.2rem)] font-bold leading-loose tabular-nums text-mov-inchis [.fisa-mecanica_&]:text-[1.15rem] [.fisa-mecanica_&]:leading-relaxed [.fisa-mecanica_&_div]:flex-nowrap [.fisa-mecanica_&_div]:whitespace-nowrap">
      {/* prietenii lui 10, cu perechea folosită evidențiată (doar pe ecran; pe fișă ocupă prea mult loc) */}
      {laZece && (
        <div className="mb-1 flex flex-wrap items-center gap-1.5 text-base font-semibold [.fisa-mecanica_&]:hidden" aria-label="Prietenii lui 10">
          <span className="mr-1 text-gray-600">Prietenii lui 10:</span>
          {PRIETENII_LUI_10.map(([x, y]) => {
            const aici = (x === u && y === adaos) || (y === u && x === adaos);
            const vizibil = aici && (interactiv ? ok("adaos") || indiciu >= 1 : rezolvat || indiciu >= 1);
            return (
              <span key={x} className={`rounded-xl px-2 py-0.5 tabular-nums ${vizibil ? "bg-galben text-mov-inchis ring-2 ring-galben" : "bg-mov-deschis text-mov"}`}>{x} + {y}</span>
            );
          })}
        </div>
      )}
      <div>{d.a} {s} {d.b} = ?</div>
      <div className="flex flex-wrap items-center gap-2 text-[0.85em]">
        <span>{d.b} →</span> {casuta("rot")}
        <span className="text-[0.7em] font-semibold text-gray-600">am adăugat</span> {casuta("adaos", 3)}
        {laZece && ((interactiv && ok("adaos")) || rezolvat || (!interactiv && indiciu >= 1)) && (
          <span className="text-[0.6em] font-semibold text-mov">({u} + {adaos} = 10)</span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span>{d.a} {s}</span>
        {dat("rot") || (interactiv && ok("rot")) ? <span>{d.rot}</span> : <span className="text-gray-400">…</span>}
        <span>=</span> {casuta("partial")}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {dat("partial") || (interactiv && ok("partial")) ? <span>{partial}</span> : <span className="text-gray-400">…</span>}
        <span>{inapoi}</span>
        {dat("adaos") || (interactiv && ok("adaos")) ? <span>{adaos}</span> : <span className="text-gray-400">…</span>}
        <span>=</span> {casuta("final")}
      </div>
      {interactiv && (
        <p className="mt-1 max-w-md text-base font-normal leading-snug text-gray-600">
          {d.op === "+" ? "La adunare: am adunat prea mult, deci scădem cât am adăugat la rotunjire." : "La scădere: am scăzut prea mult, deci adunăm înapoi cât am adăugat la rotunjire."}
        </p>
      )}
    </div>
  );
}
