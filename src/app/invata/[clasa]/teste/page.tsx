import Link from "next/link";
import { notFound } from "next/navigation";
import { TESTE_CLASA_2 } from "@/continut/clasa-2/teste";

export const metadata = { title: "Teste · Clasa a II-a · Matematică cu Sens" };
export function generateStaticParams() {
  return [{ clasa: "2" }];
}

const TIP = {
  initial: { icon: "🚦", eticheta: "Inițial", culoare: "#2e9e5b" },
  diagnostic: { icon: "🧭", eticheta: "Diagnostic", culoare: "#6a59a7" },
  formativ: { icon: "📝", eticheta: "Pe capitol", culoare: "#e07a1f" },
  sumativ: { icon: "🏆", eticheta: "Final", culoare: "#2f6fd1" },
} as const;

export default async function Teste({ params }: { params: Promise<{ clasa: string }> }) {
  const { clasa } = await params;
  if (clasa !== "2") notFound();
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <nav className="py-4 text-sm text-gray-600" aria-label="Navigare">
        <Link href="/invata/2" className="text-mov hover:underline">Clasa a II-a</Link> › Teste
      </nav>
      <h1 className="text-3xl font-bold text-mov">📝 Teste · clasa a II-a</h1>
      <p className="mt-2 text-gray-700">
        Fiecare test are <b>3 variante</b> (aceeași variantă = aceleași întrebări pentru toată clasa) și se corectează singur.
        La testele pe capitol și la testul final elevul alege nivelul: <b>Start</b>, <b>Antrenament</b> sau <b>Campion</b>.
        Profesorii pot deschide și <b>baremul</b>.
      </p>
      <ul className="mt-6 space-y-3">
        {TESTE_CLASA_2.map((t) => {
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
              <div className="flex gap-2">
                <Link href={`/invata/2/teste/${t.id}`} className="rounded-xl bg-mov px-4 py-2 font-bold text-white">Începe ▶</Link>
                <Link href={`/invata/2/teste/${t.id}?barem=1`} className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-mov ring-1 ring-mov/30">Barem</Link>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
