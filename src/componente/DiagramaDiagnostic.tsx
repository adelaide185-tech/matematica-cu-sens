import { NUME_NIVEL, type HartaClasa } from "@/continut/evaluare-initiala/harta";
import { CULORI, type Culoare, type RaportEvaluare, type RezultatAbilitate } from "@/servicii/evaluare-initiala";

/** Clasele Tailwind pentru fiecare culoare a diagramei (tokenii din globals.css). */
const STIL: Record<Culoare, { bara: string; fundal: string; text: string; hex: string }> = {
  rosu: { bara: "bg-rosu", fundal: "bg-rosu-deschis", text: "text-rosu", hex: "#d9534f" },
  galben: { bara: "bg-galben", fundal: "bg-galben-deschis", text: "text-[#8a6d00]", hex: "#f9c50f" },
  verde: { bara: "bg-verde", fundal: "bg-verde-deschis", text: "text-verde", hex: "#2e9e5b" },
};

export interface DateEvaluare {
  copil: string;
  data: string;
  trainer: string;
  varianta: number;
}

function CercScor({ r }: { r: RaportEvaluare }) {
  const total = r.numar.rosu + r.numar.galben + r.numar.verde || 1;
  const v = (r.numar.verde / total) * 360;
  const g = v + (r.numar.galben / total) * 360;
  const fundal = `conic-gradient(${STIL.verde.hex} 0 ${v}deg, ${STIL.galben.hex} ${v}deg ${g}deg, ${STIL.rosu.hex} ${g}deg 360deg)`;
  return (
    <div className="relative h-36 w-36 shrink-0 rounded-full print:[print-color-adjust:exact]" style={{ background: fundal }} role="img"
      aria-label={`Scor ${r.procent}%: ${r.numar.verde} abilități verzi, ${r.numar.galben} galbene, ${r.numar.rosu} roșii`}>
      <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-white">
        <span className="text-3xl font-bold text-cerneala">{r.procent}%</span>
        <span className="text-xs text-gray-600">{r.obtinut.toLocaleString("ro-RO")} / {r.maxim} p</span>
      </div>
    </div>
  );
}

function ChipItem({ nr, punctaj }: { nr: number; punctaj: number }) {
  const c: Culoare = punctaj === 1 ? "verde" : punctaj === 0.5 ? "galben" : "rosu";
  const eticheta = punctaj === 1 ? "corect" : punctaj === 0.5 ? "parțial" : "greșit";
  return (
    <span className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1 text-xs font-bold print:[print-color-adjust:exact] ${STIL[c].fundal} ${STIL[c].text} ring-1 ring-current/30`} title={`Itemul ${nr}: ${eticheta}`}>
      {nr}<span className="sr-only"> {eticheta}</span>
    </span>
  );
}

function RandAbilitate({ a, cuInterpretare }: { a: RezultatAbilitate; cuInterpretare: boolean }) {
  const s = STIL[a.culoare];
  return (
    <li className="break-inside-avoid border-t border-gray-200 py-2 first:border-t-0">
      <div className="grid grid-cols-[minmax(0,1fr)_7rem_3rem_5.5rem] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_9rem_3rem_5.5rem_6rem] print:grid-cols-[minmax(0,1fr)_7rem_2.5rem_5rem_5.5rem]">
        <div className="min-w-0">
          <span className="mr-1 text-xs font-bold text-gray-500">{a.abil.cod}</span>
          <span className="font-semibold">{a.abil.titlu}</span>
        </div>
        <div className="h-3.5 overflow-hidden rounded-full bg-gray-200 print:[print-color-adjust:exact]" aria-hidden>
          <div className={`h-full rounded-full ${s.bara} print:[print-color-adjust:exact]`} style={{ width: `${Math.max(3, a.procent)}%` }} />
        </div>
        <span className={`text-right font-bold ${s.text}`}>{a.procent}%</span>
        <span className="text-xs text-gray-700">{a.nivelAtins ? NUME_NIVEL[a.nivelAtins] : "—"}</span>
        <span className="col-span-4 flex flex-wrap gap-1 sm:col-span-1 sm:justify-end print:col-span-1 print:justify-end">
          {a.itemi.map((x) => <ChipItem key={x.nr} nr={x.nr} punctaj={x.punctaj} />)}
        </span>
      </div>
      {cuInterpretare && <p className="mt-1 text-sm text-gray-700">{a.interpretare}</p>}
    </li>
  );
}

export function DiagramaDiagnostic({ harta, raport: r, date, cuInterpretare = true }: { harta: HartaClasa; raport: RaportEvaluare; date: DateEvaluare; cuInterpretare?: boolean }) {
  return (
    <article className="diagrama mx-auto max-w-4xl rounded-3xl bg-white p-6 text-cerneala shadow-md print:max-w-none print:rounded-none print:p-0 print:shadow-none">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b-4 border-mov pb-3">
        <div>
          <p className="text-sm font-semibold text-mov">Mate cu Sens · Fabrica de Inteligență</p>
          <h1 className="text-2xl font-bold">Diagrama de diagnostic · Evaluare inițială</h1>
          <p className="text-sm text-gray-700">Harta abilităților: {harta.nume} ({harta.program}) · varianta {date.varianta}</p>
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 text-sm">
          <dt className="text-gray-600">Copil:</dt><dd className="font-bold">{date.copil || "—"}</dd>
          <dt className="text-gray-600">Data:</dt><dd>{date.data}</dd>
          <dt className="text-gray-600">Trainer:</dt><dd>{date.trainer || "—"}</dd>
        </dl>
      </header>

      <section className="mt-4 flex flex-wrap items-center gap-5 break-inside-avoid">
        <CercScor r={r} />
        <div className="min-w-0 flex-1">
          <p className="text-lg">{r.rezumat}</p>
          <ul className="mt-2 flex flex-wrap gap-2 text-sm">
            {(["verde", "galben", "rosu"] as Culoare[]).map((c) => (
              <li key={c} className={`rounded-full px-3 py-1 font-semibold print:[print-color-adjust:exact] ${STIL[c].fundal} ${STIL[c].text}`}>{r.numar[c]} {CULORI[c].nume.toLowerCase()} · {CULORI[c].sens}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-5 grid gap-4 break-inside-avoid sm:grid-cols-2 print:grid-cols-2">
        <div className="rounded-2xl bg-verde-deschis p-4 print:[print-color-adjust:exact]">
          <h2 className="font-bold text-verde">Ce face deja bine</h2>
          {r.forte.length ? (
            <ul className="mt-1 list-disc pl-5 text-sm">{r.forte.map((a) => <li key={a.abil.cod}>{a.abil.parinte}</li>)}</ul>
          ) : <p className="mt-1 text-sm">Încă nicio abilitate nu e complet sigură. Pornim de la itemii rezolvați corect.</p>}
        </div>
        <div className="rounded-2xl bg-rosu-deschis p-4 print:[print-color-adjust:exact]">
          <h2 className="font-bold text-rosu">Ce lucrăm în următoarele 12 ședințe</h2>
          {r.prioritati.length ? (
            <ul className="mt-1 list-disc pl-5 text-sm">{r.prioritati.map((a) => <li key={a.abil.cod}><b>{a.abil.cod}</b> {a.abil.titlu}</li>)}</ul>
          ) : <p className="mt-1 text-sm">Toate abilitățile clasei sunt sigure: trecem la provocări și la harta clasei următoare.</p>}
        </div>
      </section>

      <section className="mt-5 break-inside-avoid">
        <h2 className="text-lg font-bold text-mov">Planul pe 12 ședințe</h2>
        <table className="mt-1 w-full text-left text-sm">
          <tbody>
            {r.plan.map((p) => (
              <tr key={p.titlu} className="border-t border-gray-200"><th scope="row" className="w-36 py-1.5 pr-2 align-top">{p.titlu}</th><td className="py-1.5">{p.ce}</td></tr>
            ))}
            <tr className="border-t border-gray-200"><th scope="row" className="py-1.5 pr-2 align-top">Ședința 12</th><td className="py-1.5">Reevaluare pe aceleași abilități, cu o variantă nouă a testului, și diagrama „înainte / acum”.</td></tr>
          </tbody>
        </table>
      </section>

      <section className="mt-5">
        <h2 className="text-lg font-bold text-mov">Rezultatul pe domenii și abilități</h2>
        <p className="text-xs text-gray-600">Bara = procentul obținut · Nivel = cel mai înalt nivel MEM la care itemul e rezolvat complet · Pătratele = numerele itemilor din test.</p>
        {r.domenii.map((d) => (
          <div key={d.domeniu} className="mt-3 rounded-2xl ring-1 ring-gray-200 break-inside-avoid">
            <h3 className={`flex items-center justify-between rounded-t-2xl px-4 py-2 font-bold print:[print-color-adjust:exact] ${STIL[d.culoare].fundal}`}>
              <span>{d.nume}</span><span className={STIL[d.culoare].text}>{d.procent}%</span>
            </h3>
            <ul className="px-4 py-1">{d.abilitati.map((a) => <RandAbilitate key={a.abil.cod} a={a} cuInterpretare={cuInterpretare} />)}</ul>
          </div>
        ))}
        {r.bonus.length > 0 && (
          <div className="mt-3 rounded-2xl border-2 border-dashed border-mov/40 break-inside-avoid">
            <h3 className="px-4 pt-2 font-bold text-mov">Bonus, peste programă (nu intră în scor)</h3>
            <ul className="px-4 py-1">{r.bonus.map((a) => <RandAbilitate key={a.abil.cod} a={a} cuInterpretare={cuInterpretare} />)}</ul>
          </div>
        )}
      </section>

      <section className="mt-5 rounded-2xl bg-galben-deschis p-4 break-inside-avoid print:[print-color-adjust:exact]">
        <h2 className="font-bold text-mov-inchis">Cum ajutați acasă</h2>
        <ul className="mt-1 list-disc pl-5 text-sm">
          {r.acasa.map((t) => <li key={t}>{t}</li>)}
          <li>Exersare pe platforma Mate cu Sens: 10–15 minute, de 2–3 ori pe săptămână, pe abilitățile din plan.</li>
        </ul>
      </section>

      <footer className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-gray-200 pt-2 text-xs text-gray-700 break-inside-avoid">
        {(["rosu", "galben", "verde"] as Culoare[]).map((c) => (
          <span key={c} className="flex items-center gap-1.5"><span className={`inline-block h-3 w-3 rounded-sm print:[print-color-adjust:exact] ${STIL[c].bara}`} aria-hidden />{c === "rosu" ? "0–49%" : c === "galben" ? "50–79%" : "80–100%"}: {CULORI[c].sens} · {CULORI[c].actiune}</span>
        ))}
        <span>Itemi: verde = corect, galben = parțial (0,5 p), roșu = greșit.</span>
      </footer>
    </article>
  );
}
