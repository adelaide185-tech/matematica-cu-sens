import Link from "next/link";
import { notFound } from "next/navigation";
import { db, dbConfigurata } from "@/lib/db";
import { cereRol } from "@/lib/auth";
import { filtruClaseProfesor } from "@/lib/teme";
import { analizeaza, rezumatText } from "@/servicii/interventii";
import { subiect } from "@/antrenament/registru";
import { RezumatAI } from "../../Formulare";

export const dynamic = "force-dynamic";

const PERIOADE = [7, 30, 90];

export default async function RaportClasa({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ zile?: string }> }) {
  if (!dbConfigurata) notFound();
  const s = await cereRol("PROFESOR", "ADMIN_SCOALA");
  const { id } = await params;
  const zile = PERIOADE.includes(Number((await searchParams).zile)) ? Number((await searchParams).zile) : 30;
  const clasa = await db.clasa.findFirst({ where: { id, ...filtruClaseProfesor(s) }, include: { elevi: { include: { elev: { select: { id: true, nume: true, prenume: true } } } } } });
  if (!clasa) notFound();
  const nume = new Map(clasa.elevi.map((i) => [i.elev.id, `${i.elev.prenume} ${i.elev.nume}`]));
  const ev = await db.evenimentInvatare.findMany({ where: { elevId: { in: [...nume.keys()] }, la: { gte: new Date(Date.now() - zile * 86400000) } } });
  const r = analizeaza(ev);
  const n = (id: string) => nume.get(id) ?? "—";

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-8">
      <Link href={`/profesor/clase/${clasa.id}`} className="text-sm font-semibold text-mov">← {clasa.nume}</Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-mov">Raport: {clasa.nume}</h1>
        <div className="flex gap-1 rounded-xl bg-white p-1 shadow">
          {PERIOADE.map((p) => (
            <Link key={p} href={`?zile=${p}`} className={`rounded-lg px-3 py-1.5 text-sm font-bold ${p === zile ? "bg-mov text-white" : "text-mov"}`}>{p} zile</Link>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Cifra titlu="Exerciții rezolvate" valoare={String(r.totalEvenimente)} />
        <Cifra titlu="Corect din prima" valoare={r.totalEvenimente ? `${r.procentGeneral}%` : "—"} />
        <Cifra titlu="Elevi de sprijinit" valoare={String(r.sprijin.length)} />
      </div>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow">
        <h2 className="mb-2 text-xl font-bold text-mov">Pe scurt</h2>
        <RezumatAI clasaId={clasa.id} zile={zile} initial={rezumatText(r, n)} />
      </section>

      {r.greseli.length > 0 && (
        <section className="mt-6">
          <h2 className="text-2xl font-bold text-mov">Greșeli frecvente și ce facem</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {r.greseli.map((g) => (
              <article key={g.eroare} className="rounded-3xl bg-white p-5 shadow">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-mov-inchis">{g.nume}</h3>
                  <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-red-700">{g.n}× · {g.elevi.length} {g.elevi.length === 1 ? "elev" : "elevi"}</span>
                </div>
                {g.exemple.length > 0 && <p className="mt-1 font-mono text-sm text-gray-700">{g.exemple.join("   ·   ")}</p>}
                <p className="mt-1 text-sm text-gray-600">{g.elevi.map(n).join(", ")}</p>
                <h4 className="mt-3 font-semibold text-mov">Intervenție: {g.interventie.titlu}</h4>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{g.interventie.pasi.map((p) => <li key={p}>{p}</li>)}</ul>
                {g.interventie.atelier && (
                  <Link href={g.interventie.atelier.href} className="mt-3 inline-block rounded-xl bg-mov-deschis px-3 py-1.5 text-sm font-bold text-mov">🧩 Pe tablă: {g.interventie.atelier.nume}</Link>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="mt-6 rounded-3xl bg-white p-5 shadow">
        <h2 className="text-xl font-bold text-mov">Pe noțiuni</h2>
        {!r.subiecte.length && <p className="mt-2 text-gray-600">Încă nu există exerciții rezolvate în această perioadă. Atribuiți o temă din pagina clasei.</p>}
        <div className="mt-3 space-y-3">
          {r.subiecte.map((x) => (
            <div key={x.subiect}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex-1 font-semibold">{subiect(x.subiect)?.icon} {x.titlu}</span>
                <span className="text-sm text-gray-600">{x.incercari} ex. · {x.elevi} elevi{x.eroriTop.length ? ` · ${x.eroriTop.map((e) => e.eroare).join(", ")}` : ""}</span>
                <span className="w-12 text-right font-bold">{x.procent}%</span>
                {x.procent < 70 && <Link href={`/profesor/clase/${clasa.id}?subiecte=${x.subiect}`} className="rounded-lg bg-galben px-2 py-1 text-xs font-bold text-mov-inchis">Temă de recuperare</Link>}
              </div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-gray-100">
                <div className="h-full rounded-full" style={{ width: `${x.procent}%`, background: x.procent >= 80 ? "#2e9e5b" : x.procent >= 60 ? "#e0a10c" : "#e0483e" }} />
              </div>
              {x.eleviInDificultate.length > 0 && <p className="mt-1 text-xs text-red-700">Sub 60%: {x.eleviInDificultate.map(n).join(", ")}</p>}
            </div>
          ))}
        </div>
      </section>

      {r.sprijin.length > 0 && (
        <section className="mt-6 rounded-3xl bg-white p-5 shadow">
          <h2 className="text-xl font-bold text-mov">Elevi de sprijinit individual</h2>
          <ul className="mt-2 divide-y">
            {r.sprijin.map((x) => (
              <li key={x.elevId} className="flex flex-wrap items-center gap-2 py-2">
                <span className="flex-1 font-semibold">{n(x.elevId)}</span>
                <span className="text-sm text-gray-600">{x.notiuni.join(", ")}</span>
                <span className="font-bold text-red-700">{x.procent}%</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-gray-600">„Temele mele” le recomandă automat acestor elevi noțiunile slabe, la nivelul Start; puteți trimite și o temă individuală din pagina clasei.</p>
        </section>
      )}

      {r.recomandari.length > 0 && (
        <section className="mt-6 rounded-3xl bg-mov p-5 text-white shadow">
          <h2 className="text-xl font-bold">Plan pentru săptămâna viitoare</h2>
          <ol className="mt-2 list-decimal space-y-2 pl-5">
            {r.recomandari.map((x) => <li key={x.titlu}><b>{x.titlu}.</b> {x.detalii}{x.atelier && <> <Link href={x.atelier.href} className="font-bold text-galben underline">{x.atelier.nume}</Link></>}</li>)}
          </ol>
        </section>
      )}
    </main>
  );
}

function Cifra({ titlu, valoare }: { titlu: string; valoare: string }) {
  return (
    <div className="rounded-2xl bg-white p-4 text-center shadow">
      <div className="text-sm text-gray-600">{titlu}</div>
      <div className="text-3xl font-bold text-mov">{valoare}</div>
    </div>
  );
}
