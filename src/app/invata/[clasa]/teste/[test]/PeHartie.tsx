import { VizualExercitiu } from "@/antrenament/mecanici/Mecanici";
import { raspunsPentruCopil, type Exercitiu } from "@/antrenament/tipuri";
import { printabil } from "@/motor/generatoare/din-antrenament";
import type { ItemGenerat } from "@/servicii/generare";

const Linie = ({ w = "w-28" }: { w?: string }) => <span className={`inline-block ${w} border-b-2 border-dotted border-gray-500 align-bottom`}>&nbsp;</span>;

/** Zona de răspuns pe foaie, după tipul răspunsului. */
function ZonaRaspuns({ ex }: { ex: Exercitiu }) {
  const r = ex.raspuns;
  const m = ex.mecanica;
  if (r.tip === "optiune")
    return (
      <p className="mt-2">Încercuiește răspunsul:{" "}
        {r.optiuni.map((o) => <span key={o} className="mx-1 inline-block min-w-10 rounded-full border-2 border-gray-400 px-3 py-0.5 text-center font-bold">{o}</span>)}
      </p>
    );
  if (r.tip === "campuri")
    return <p className="mt-2 flex flex-wrap gap-x-6 gap-y-2">{r.etichete.map((e, k) => <span key={k}>{e} <Linie w="w-16" /></span>)}</p>;
  if (r.tip === "ordine" && m.tip === "ordonare")
    return (
      <p className="mt-2">Numerele: <b>{m.numere.join(", ")}</b>. Scrie-le în ordine {m.crescator ? "crescătoare" : "descrescătoare"}:{" "}
        {m.numere.map((_, k) => <span key={k}>{k > 0 && (m.crescator ? " < " : " > ")}<Linie w="w-14" /></span>)}
      </p>
    );
  if (m.tip === "blocuri")
    return (
      <>
        <p className="mt-2 text-sm text-gray-700">Desenează numărul: ▢ = o sută, | = o zece, • = o unitate.</p>
        <div className="mt-1 h-28 rounded-xl border-2 border-dashed border-gray-400" />
      </>
    );
  if (m.tip === "numaratoare")
    return (
      <>
        <p className="mt-2 text-sm text-gray-700">Desenează bilele pe numărătoare.</p>
        <svg viewBox="0 0 240 120" className="mt-1 h-28" aria-hidden>
          <line x1="10" y1="110" x2="230" y2="110" stroke="#555" strokeWidth="4" />
          {["S", "Z", "U"].map((t, k) => (
            <line key={t} x1={50 + k * 70} y1="10" x2={50 + k * 70} y2="110" stroke="#555" strokeWidth="3" />
          ))}
          {["S", "Z", "U"].map((t, k) => <text key={t} x={64 + k * 70} y="104" fontSize="14" fontWeight="700">{t}</text>)}
        </svg>
      </>
    );
  if (r.tip === "construit" || r.tip === "multime") return <><p className="mt-2 text-sm text-gray-700">Rezolvă pe desen.</p><div className="mt-1 h-24 rounded-xl border-2 border-dashed border-gray-400" /></>;
  return <p className="mt-3">Răspuns: <Linie w="w-32" /></p>;
}

/** Enunțurile scrise pentru ecran („Atinge…”, „Construiește…”), reformulate pentru foaie. */
function enuntHartie(t: string): string {
  return t.replace(/^Atinge numerele/, "Scrie numerele").replace(/^Construiește numărul/, "Desenează numărul").replace(/^Arată pe numărătoare/, "Desenează pe numărătoare");
}
/** ultima indicație, fără instrucțiunile de ecran („apasă Verifică”) */
function rezolvareHartie(ex: Exercitiu): string {
  const t = ex.indicii[ex.indicii.length - 1] ?? "";
  return /apas[ăa]|atinge|trage|„Verific[ăa]”/i.test(t) ? "" : t;
}

/** Un item de test, așa cum arată pe foaia tipărită (și, cu `barem`, cu rezolvarea). */
export function ItemHartie({ nr, item, barem }: { nr: number; item: ItemGenerat; barem: boolean }) {
  const { ex } = item;
  const deDesenat = !printabil(ex) && (ex.mecanica.tip === "blocuri" || ex.mecanica.tip === "numaratoare" || ex.mecanica.tip === "ordonare");
  return (
    <li className="break-inside-avoid border-b border-gray-200 py-3">
      <div className="flex items-start gap-2">
        <span className="font-bold">{nr}.</span>
        <span className="flex-1 font-semibold">{enuntHartie(ex.enunt)}</span>
        <span className="shrink-0 text-sm text-gray-500">{item.puncte} p</span>
      </div>
      {ex.mecanica.tip !== "expresie" && !deDesenat && (
        <div className="pointer-events-none mt-2 origin-top-left scale-[0.8]">
          <VizualExercitiu m={ex.mecanica.tip === "cadru10" ? { ...ex.mecanica, interactiv: false } : ex.mecanica} indiciu={0} rezolvat={false} />
        </div>
      )}
      {!barem && <ZonaRaspuns ex={ex} />}
      {barem && (
        <div className="mt-2 rounded-lg bg-galben-deschis p-2 text-sm print:bg-transparent print:p-0">
          <b>R: {raspunsPentruCopil(ex)}</b>{rezolvareHartie(ex) && <> · <span className="text-gray-700">{rezolvareHartie(ex)}</span></>}
        </div>
      )}
    </li>
  );
}
