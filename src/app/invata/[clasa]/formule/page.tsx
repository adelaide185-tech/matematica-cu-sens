import Link from "next/link";
import { notFound } from "next/navigation";
import { CURRICULUM_CLASA_2 } from "@/continut";
import { FORMULE_CLASA_2 } from "@/continut/clasa-2/formule";
import { BtnPrint } from "@/componente/invata/BtnPrint";
import { T } from "@/componente/invata/Text";

export const metadata = { title: "Formule și reguli · Clasa a II-a · Matematică cu Sens" };
export function generateStaticParams() {
  return [{ clasa: "2" }];
}

export default async function Formule({ params }: { params: Promise<{ clasa: string }> }) {
  const { clasa } = await params;
  if (clasa !== "2") notFound();
  const culoare = new Map(CURRICULUM_CLASA_2.capitole.map((c) => [c.id, c]));
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <nav className="py-4 text-sm text-gray-600 print:hidden" aria-label="Navigare">
        <Link href="/invata/2" className="text-mov hover:underline">Clasa a II-a</Link> › Formule și reguli
      </nav>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-mov">📐 Formule și reguli · clasa a II-a</h1>
          <p className="mt-1 text-gray-700">Cartonașul de buzunar: tot ce trebuie ținut minte, pe capitole, cu exemple.</p>
        </div>
        <BtnPrint />
      </div>
      <div className="mt-6 columns-1 gap-4 md:columns-2 print:columns-2">
        {FORMULE_CLASA_2.map((g) => {
          const c = culoare.get(g.capitol);
          return (
            <section key={g.capitol} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-mov/10">
              <h2 className="px-4 py-2 font-bold text-white" style={{ background: c?.culoare ?? "#6a59a7" }}>{c?.icon} {c ? `Cap. ${c.numar} · ` : ""}{g.titlu}</h2>
              <ul className="divide-y divide-mov/10">
                {g.formule.map((f, i) => (
                  <li key={i} className="px-4 py-2">
                    <div className="font-semibold text-cerneala"><T s={f.f} /></div>
                    {f.ex && <div className="font-mono text-sm text-mov-inchis">{f.ex}</div>}
                    {f.nota && <div className="text-sm text-gray-600"><T s={f.nota} /></div>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
