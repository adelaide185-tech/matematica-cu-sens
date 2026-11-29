import Link from "next/link";
import { notFound } from "next/navigation";
import { db, dbConfigurata } from "@/lib/db";
import { cereRol } from "@/lib/auth";
import { filtruClaseProfesor } from "@/lib/teme";
import { subiecteClasa } from "@/antrenament/registru";
import { stergeLegaturaParinte } from "@/lib/actiuni-clasa";
import type { Clasa } from "@/motor/tipuri";
import { FormParinte, FormTema } from "../Formulare";

export const dynamic = "force-dynamic";

export default async function PaginaClasa({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ subiecte?: string }> }) {
  if (!dbConfigurata) notFound();
  const s = await cereRol("PROFESOR", "ADMIN_SCOALA");
  const { id } = await params;
  const q = await searchParams;
  const clasa = await db.clasa.findFirst({
    where: { id, ...filtruClaseProfesor(s) },
    include: {
      elevi: { include: { elev: { select: { id: true, nume: true, prenume: true, email: true, parinti: { include: { parinte: { select: { id: true, email: true, nume: true, prenume: true } } } } } } } },
      teme: { orderBy: { creatLa: "desc" }, take: 15, include: { incercari: { where: { terminat: { not: null } }, select: { elevId: true } } } },
    },
  });
  if (!clasa) notFound();
  const elevi = clasa.elevi.map((i) => i.elev).sort((a, b) => a.nume.localeCompare(b.nume, "ro"));
  const ids = elevi.map((e) => e.id);
  const luna = new Date(Date.now() - 30 * 86400000);
  const [st, slabe] = await Promise.all([
    db.evenimentInvatare.groupBy({ by: ["elevId", "corect"], where: { elevId: { in: ids }, la: { gte: luna } }, _count: { _all: true } }),
    db.stapanire.findMany({ where: { elevId: { in: ids }, scor: { lt: 50 }, incercari: { gte: 3 } }, orderBy: { scor: "asc" } }),
  ]);
  const subiecte = subiecteClasa(clasa.nivel as Clasa).map((x) => ({ id: x.id, titlu: x.titlu, icon: x.icon, domeniu: x.domeniu }));
  const titlu = (sid: string) => subiecte.find((x) => x.id === sid)?.titlu ?? sid;

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-8">
      <Link href="/profesor/clase" className="text-sm font-semibold text-mov">← Clasele mele</Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-mov">{clasa.nume}</h1>
        <Link href={`/profesor/clase/${clasa.id}/raport`} className="rounded-xl bg-galben px-4 py-2 font-bold text-mov-inchis">📊 Raport: greșeli frecvente și intervenții</Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="rounded-3xl bg-white p-5 shadow">
          <h2 className="text-xl font-bold text-mov">Elevi ({elevi.length})</h2>
          <p className="text-sm text-gray-600">Ultimele 30 de zile. Părintele vede doar progresul copilului lui.</p>
          <div className="mt-3 divide-y">
            {!elevi.length && <p className="py-4 text-gray-600">Încă nu sunt elevi în clasă (se importă din pagina Administrare).</p>}
            {elevi.map((e) => {
              const ok = st.find((x) => x.elevId === e.id && x.corect)?._count._all ?? 0;
              const gr = st.find((x) => x.elevId === e.id && !x.corect)?._count._all ?? 0;
              const p = ok + gr ? Math.round((100 * ok) / (ok + gr)) : null;
              const sl = slabe.filter((x) => x.elevId === e.id).slice(0, 3);
              return (
                <div key={e.id} className="py-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex-1 font-semibold">{e.nume} {e.prenume}</span>
                    <span className="text-sm text-gray-600">{ok + gr} ex.</span>
                    <span className={`w-14 text-right font-bold ${p === null ? "text-gray-400" : p >= 80 ? "text-green-700" : p >= 60 ? "text-amber-700" : "text-red-700"}`}>{p === null ? "—" : `${p}%`}</span>
                  </div>
                  {sl.length > 0 && <p className="mt-1 text-sm text-red-700">De sprijinit: {sl.map((x) => titlu(x.competenta)).join(", ")}</p>}
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                    {e.parinti.map((l) => (
                      <form key={l.parinteId} action={stergeLegaturaParinte} className="flex items-center gap-1 rounded-full bg-crem px-3 py-0.5">
                        <span>👪 {l.parinte.email}</span>
                        <input type="hidden" name="parinteId" value={l.parinteId} /><input type="hidden" name="elevId" value={e.id} />
                        <button type="submit" aria-label="scoate legătura cu părintele" className="text-gray-400 hover:text-red-700">✕</button>
                      </form>
                    ))}
                    <FormParinte elevId={e.id} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-3xl bg-white p-5 shadow">
            <h2 className="text-xl font-bold text-mov">🎮 Atribuie temă / joc</h2>
            <p className="mb-3 text-sm text-gray-600">Elevii o găsesc în „Temele mele”; rezultatele și greșelile apar în raport.</p>
            <FormTema clasaId={clasa.id} nivelClasa={clasa.nivel} subiecte={subiecte} elevi={elevi.map((e) => ({ id: e.id, nume: `${e.nume} ${e.prenume}` }))}
              preselectate={q.subiecte?.split(",") ?? []} />
          </section>
          <section className="rounded-3xl bg-white p-5 shadow">
            <h2 className="text-xl font-bold text-mov">Teme trimise</h2>
            <ul className="mt-2 divide-y text-sm">
              {!clasa.teme.length && <li className="py-2 text-gray-600">Nicio temă încă.</li>}
              {clasa.teme.map((t) => (
                <li key={t.id} className="flex items-center gap-2 py-2">
                  <span aria-hidden>{t.mecanica === "antrenament" ? "🎮" : t.test ? "📝" : "✏️"}</span>
                  <Link href={`/profesor/teme/${t.id}`} className="flex-1 font-semibold text-mov hover:underline">{t.titlu}</Link>
                  <span className="text-gray-600">{new Set(t.incercari.map((i) => i.elevId)).size}/{elevi.length}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-gray-600">Fișe pe hârtie (PDF + barem): <Link href="/profesor" className="font-semibold text-mov underline">Generator de fișe</Link>.</p>
          </section>
        </aside>
      </div>
    </main>
  );
}
