import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CLASE_INVATA, clasaDinParam } from "@/continut/clase";
import { NavInvata } from "@/componente/invata/NavInvata";

export async function generateMetadata({ params }: { params: Promise<{ clasa: string }> }): Promise<Metadata> {
  const C = clasaDinParam((await params).clasa);
  return { title: `Teste și evaluări · ${C?.nume ?? ""} · Matematică cu Sens` };
}
export function generateStaticParams() {
  return CLASE_INVATA.map((c) => ({ clasa: String(c) }));
}

const TIP = {
  initial: { icon: "🚦", eticheta: "Inițial", culoare: "#2e9e5b" },
  diagnostic: { icon: "🧭", eticheta: "Diagnostic", culoare: "#6a59a7" },
  formativ: { icon: "📝", eticheta: "Pe capitol", culoare: "#e07a1f" },
  sumativ: { icon: "🏆", eticheta: "Final", culoare: "#2f6fd1" },
} as const;

export default async function Teste({ params }: { params: Promise<{ clasa: string }> }) {
  const C = clasaDinParam((await params).clasa);
  if (!C) notFound();
  const n = C.clasa;
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <NavInvata clasa={n} />
      <nav className="pb-4 text-sm text-gray-600" aria-label="Unde ești">
        <Link href={`/invata/${n}`} className="text-mov hover:underline">{C.nume}</Link> › Teste și evaluări
      </nav>
      <h1 className="text-3xl font-bold text-mov">📝 Teste și evaluări · {C.numeMic}</h1>
      <p className="mt-2 text-gray-700">
        Fiecare test se poate da <b>în aplicație</b> (o întrebare pe ecran, corectare automată) sau <b>pe hârtie</b> (foaie A4 de tipărit, cu barem).
        Are <b>3 variante</b>: aceeași variantă are aceleași întrebări în aplicație și pe foaie, deci o parte din clasă poate lucra pe tabletă și restul pe hârtie.
        La evaluările pe capitol și la cea finală elevul alege nivelul: <b>Start</b>, <b>Antrenament</b> sau <b>Campion</b>.
        Lucrările pe hârtie se pot corecta rapid în aplicație („Corectez”), care calculează calificativul.
      </p>
      <ul className="mt-6 space-y-3">
        {C.teste.map((t) => {
          const tip = TIP[t.tip];
          const itemi = t.sectiuni.reduce((s, x) => s + x.itemi.length, 0);
          const puncte = t.sectiuni.reduce((s, x) => s + x.itemi.reduce((a, i) => a + i.puncte, 0), 0);
          return (
            <li key={t.id} className="flex flex-wrap items-center gap-4 rounded-2xl bg-hartie p-4 shadow-sm ring-1 ring-mov/10">
              <span className="text-3xl" aria-hidden>{tip.icon}</span>
              <div className="min-w-0 flex-1">
                <span className="rounded-full px-2 py-0.5 text-xs font-bold text-white" style={{ background: tip.culoare }}>{tip.eticheta}</span>
                <h2 className="mt-1 font-bold text-mov-inchis">{t.titlu}</h2>
                <p className="text-sm text-gray-600">{itemi} întrebări · {puncte} puncte · aprox. {t.minute} minute</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/invata/${n}/teste/${t.id}?mod=aplicatie`} className="rounded-xl bg-mov px-4 py-2 font-bold text-white">📱 În aplicație</Link>
                <Link href={`/invata/${n}/teste/${t.id}?mod=hartie`} className="rounded-xl bg-galben px-4 py-2 font-bold text-mov-inchis">📄 Pe hârtie</Link>
                <Link href={`/invata/${n}/teste/${t.id}?mod=corectare`} className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-mov ring-1 ring-mov/30">✅ Corectez</Link>
                <Link href={`/invata/${n}/teste/${t.id}?barem=1`} className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-mov ring-1 ring-mov/30">🔑 Barem</Link>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
