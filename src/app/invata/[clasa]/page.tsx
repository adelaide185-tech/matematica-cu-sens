import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CLASE_INVATA, clasaDinParam } from "@/continut/clase";
import { teoriiClasa } from "@/continut/teorii";
import { T } from "@/componente/invata/Text";
import { NavInvata } from "@/componente/invata/NavInvata";

export function generateStaticParams() {
  return CLASE_INVATA.map((c) => ({ clasa: String(c) }));
}

export async function generateMetadata({ params }: { params: Promise<{ clasa: string }> }): Promise<Metadata> {
  const C = clasaDinParam((await params).clasa);
  return { title: C ? `${C.nume} · Lecții, teste, formule · Matematică cu Sens` : "Lecții" };
}

export default async function Hub({ params }: { params: Promise<{ clasa: string }> }) {
  const C = clasaDinParam((await params).clasa);
  if (!C) notFound();
  const n = C.clasa;
  const rezumat = new Map(teoriiClasa(n).map((t) => [t.lectie, t.rezumat]));
  const nrLectii = C.curriculum.capitole.reduce((s, c) => s + c.lectii.length, 0);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <NavInvata clasa={n} />
      <h1 className="mt-2 text-3xl font-bold text-mov sm:text-4xl">Matematică · {C.nume}</h1>
      <p className="mt-2 max-w-3xl text-lg text-gray-700">
        {C.curriculum.capitole.length} capitole și {nrLectii} de lecții explicate pas cu pas, cu desene și exemple rezolvate, teste cu barem și formulele clasei. Pentru elevi, părinți și profesori.
      </p>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Scurtături">
        <Card href={`/invata/${n}/teste/diagnostic`} icon="🧭" titlu="Află-ți nivelul" text="Nu știi la ce nivel ești? Test de diagnostic pe toate capitolele." culoare="#6a59a7" />
        <Card href={`/invata/${n}/teste/initial`} icon="🚦" titlu="Evaluare inițială" text={`Ce ți-a rămas din ${C.anterior}. În aplicație sau pe hârtie.`} culoare="#2e9e5b" />
        <Card href={`/invata/${n}/teste`} icon="📝" titlu="Teste și evaluări" text="Pe capitole și finală, pe 3 niveluri. În aplicație sau pe hârtie, cu barem." culoare="#e07a1f" />
        <Card href={`/invata/${n}/formule`} icon="📐" titlu="Formule și reguli" text="Toate regulile clasei pe o pagină, de tipărit." culoare="#2f6fd1" />
      </section>

      <section className="mt-10" aria-labelledby="lectii">
        <h2 id="lectii" className="text-2xl font-bold text-mov">Toate lecțiile</h2>
        <div className="mt-4 space-y-6">
          {C.curriculum.capitole.map((c) => (
            <div key={c.id} className="overflow-hidden rounded-3xl bg-hartie shadow-md">
              <div className="flex items-center gap-3 px-5 py-3 text-white" style={{ background: c.culoare }}>
                <span className="text-3xl" aria-hidden>{c.icon}</span>
                <h3 className="text-xl font-bold">Cap. {c.numar} · {c.titlu}</h3>
                {c.numar > 0 && (
                  <Link href={`/invata/${n}/teste/formativ-cap${c.numar}`} className="ml-auto shrink-0 rounded-xl bg-white/20 px-3 py-1 text-sm font-semibold hover:bg-white/30">Evaluare ▶</Link>
                )}
              </div>
              <ol className="divide-y divide-mov/10">
                {c.lectii.map((l, k) => (
                  <li key={l.id}>
                    <Link href={`/invata/${n}/lectii/${l.id}`} className="flex gap-4 px-5 py-3 transition hover:bg-mov/5">
                      <span className="mt-0.5 w-6 shrink-0 text-right font-bold text-gray-400">{k + 1}.</span>
                      <span>
                        <span className="block font-bold text-mov-inchis">
                          {l.titlu}
                          {l.nivel2 && <span className="ml-2 rounded-full bg-galben-deschis px-2 py-0.5 text-xs font-semibold text-gray-700">Nivel 2 · extindere</span>}
                        </span>
                        <span className="block text-sm text-gray-600"><T s={rezumat.get(l.id) ?? ""} /></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-3xl border-2 border-dashed border-mov/30 p-5">
        <h2 className="text-xl font-bold text-mov">👩‍🏫 Pentru profesori și părinți</h2>
        <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-700">
          <li>Fiecare lecție are secțiunea <b>„Pentru profesori și părinți”</b>: cum predăm noțiunea (Concret → Desen → Simbol), întrebări, verificare, diferențiere și materiale.</li>
          <li>Testele merg <b>în aplicație</b>, <b>pe hârtie</b> (cu barem) sau la <b>corectarea unei lucrări</b>. Aceeași variantă dă aceleași întrebări pentru toată clasa.</li>
          <li>Fișe de lucru pe fiecare lecție: <Link href={`/profesor?clasa=${n}`} className="font-semibold text-mov underline">generatorul de fișe</Link>. Fișe de calcul cu 5–200 de exerciții: <Link href={`/profesor/calcul?clasa=${n}`} className="font-semibold text-mov underline">generatorul de calcul</Link>.</li>
          <li>Lecțiile marcate <b>Nivel 2</b> sunt extinderi peste programa obligatorie.</li>
        </ul>
      </section>
    </main>
  );
}

function Card({ href, icon, titlu, text, culoare }: { href: string; icon: string; titlu: string; text: string; culoare: string }) {
  return (
    <Link href={href} className="flex h-full flex-col rounded-3xl bg-hartie p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl" style={{ borderTop: `6px solid ${culoare}` }}>
      <span className="text-4xl" aria-hidden>{icon}</span>
      <span className="mt-2 text-lg font-bold" style={{ color: culoare }}>{titlu}</span>
      <span className="text-sm text-gray-600">{text}</span>
    </Link>
  );
}
