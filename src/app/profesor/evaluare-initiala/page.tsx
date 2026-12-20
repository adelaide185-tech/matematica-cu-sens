import Link from "next/link";
import type { Metadata } from "next";
import { HARTI, hartaRecomandata } from "@/continut/evaluare-initiala/harta";
import { CULORI } from "@/servicii/evaluare-initiala";

export const metadata: Metadata = { title: "Evaluare inițială · Mate cu Sens" };

const CLASE_COPIL = [1, 2, 3, 4, 5] as const;
const NUME = ["clasa I", "clasa a II-a", "clasa a III-a", "clasa a IV-a", "clasa a V-a"];

export default function PaginaEvaluariInitiale() {
  const luna = new Date().getMonth() + 1;
  return (
    <main className="mx-auto max-w-4xl px-4 py-6">
      <header className="rounded-3xl bg-mov p-6 text-white shadow-lg">
        <nav className="mb-2 text-sm opacity-90"><Link href="/profesor" className="underline">Profesor</Link></nav>
        <h1 className="text-2xl font-bold sm:text-3xl">Evaluare inițială · diagrama de diagnostic</h1>
        <p className="mt-1 opacity-95">Copilul rezolvă testul pe tabletă, platforma îl corectează imediat, trainerul verifică punctajele parțiale, iar părintele primește diagrama colorată cu interpretare și planul pe 12 ședințe.</p>
      </header>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-mov/15">
        <h2 className="text-xl font-bold text-mov">Ce hartă aleg?</h2>
        <p className="text-gray-700">Testul se dă pe clasa încheiată. Recomandarea de azi:</p>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
          {CLASE_COPIL.map((c, k) => {
            const h = HARTI[hartaRecomandata(c, luna)];
            return (
              <li key={c} className="rounded-xl bg-mov-deschis/50 px-3 py-2">Copil în <b>{NUME[k]}</b> → <Link href={`/profesor/evaluare-initiala/${h.clasa}`} className="font-semibold text-mov underline">harta {h.nume}</Link></li>
            );
          })}
        </ul>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        {Object.values(HARTI).map((h) => {
          const itemi = h.abilitati.reduce((s, a) => s + a.itemi.length, 0);
          return (
            <div key={h.clasa} className="flex flex-col rounded-3xl bg-hartie p-5 shadow-md ring-2 ring-mov/15 transition hover:ring-mov">
              <Link href={`/profesor/evaluare-initiala/${h.clasa}`} className="block">
                <div className="text-2xl font-bold text-mov">{h.nume}</div>
                <div className="mt-1 text-gray-700">{h.abilitati.length} abilități · {itemi} itemi · ~{h.minute} min</div>
                <div className="mt-1 text-sm text-gray-600">{h.program} · pentru {h.potrivita}</div>
              </Link>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                <Link href={`/profesor/evaluare-initiala/${h.clasa}`} className="rounded-xl bg-mov px-3 py-1.5 font-bold text-white">▶ Pe ecran</Link>
                <Link href={`/profesor/evaluare-initiala/${h.clasa}/hartie?mod=fisa`} className="rounded-xl bg-white px-3 py-1.5 font-bold text-mov ring-1 ring-mov/30">📄 Fișa copilului</Link>
                <Link href={`/profesor/evaluare-initiala/${h.clasa}/hartie?mod=barem`} className="rounded-xl bg-white px-3 py-1.5 font-bold text-mov ring-1 ring-mov/30">🔑 Barem</Link>
              </div>
            </div>
          );
        })}
      </section>

      <section className="mt-6 rounded-3xl bg-white p-5 text-sm shadow-sm ring-1 ring-mov/15">
        <h2 className="text-lg font-bold text-mov">Cum se citește diagrama</h2>
        <ul className="mt-1 list-disc pl-5">
          {(["rosu", "galben", "verde"] as const).map((c) => <li key={c}><b>{CULORI[c].nume}</b> ({c === "rosu" ? "0–49%" : c === "galben" ? "50–79%" : "80–100%"}): {CULORI[c].sens}. {CULORI[c].actiune}.</li>)}
          <li>Nivelul atins = cel mai înalt nivel MEM (De bază, Consolidat, Avansat) la care copilul a rezolvat complet itemul.</li>
          <li>Punctaj pe item: 1 = corect, 0,5 = metodă corectă cu greșeală de calcul, 0 = greșit sau nerezolvat.</li>
        </ul>
      </section>
    </main>
  );
}
