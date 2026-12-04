import Link from "next/link";
import { redirect } from "next/navigation";
import { db, dbConfigurata } from "@/lib/db";
import { sesiuneCurenta } from "@/lib/auth";
import { filtruTemeElev, linkSesiune, type ConfigTemaAntrenament } from "@/lib/teme";
import { nivelAdaptat, recomandariElev } from "@/lib/memorie-db";
import { NIVEL_ELEV } from "@/domeniu/niveluri";
import { NIVELURI_JOC } from "@/antrenament/tipuri";

export const dynamic = "force-dynamic";

async function deschideCod(f: FormData) {
  "use server";
  const cod = String(f.get("cod") ?? "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (cod) redirect(`/elev/tema/${cod}`);
}

const CULOARE_NIVEL = { start: "#2e9e5b", antrenament: "#2f6fd1", campion: "#6a59a7" } as const;

export default async function TemeleMele() {
  const s = dbConfigurata ? await sesiuneCurenta() : null;
  if (!s || s.rol !== "ELEV") {
    return (
      <main className="mx-auto max-w-3xl p-6 text-center">
        <h1 className="text-3xl font-bold text-mov">Temele mele</h1>
        <p className="mt-4 rounded-2xl bg-hartie p-6 shadow">Temele online și exercițiile recomandate apar aici după ce intri cu contul tău de elev.</p>
      </main>
    );
  }
  const [teme, { clasa, recomandari }] = await Promise.all([
    db.tema.findMany({
      where: filtruTemeElev(s.id),
      orderBy: { creatLa: "desc" },
      take: 50,
      include: { incercari: { where: { elevId: s.id, terminat: { not: null } }, orderBy: { terminat: "desc" }, take: 1 } },
    }),
    recomandariElev(s.id, 3),
  ]);
  const linkuri = await Promise.all(teme.map(async (t) => {
    if (t.mecanica !== "antrenament") return `/elev/tema/${t.cod}`;
    const c = t.config as unknown as ConfigTemaAntrenament;
    const nivel = c.adaptiv ? await nivelAdaptat(s.id, c.subiecte) : c.nivel;
    return linkSesiune({ ...c, nivel }, { tema: t.id });
  }));
  const toate = recomandari.length
    ? linkSesiune({ clasa, subiecte: recomandari.map((r) => r.subiect), nivel: recomandari[0].nivelJoc, n: 10 }, { sursa: "recomandare" })
    : null;

  return (
    <main className="mx-auto max-w-3xl px-4 pb-12">
      <h1 className="mt-4 text-center text-3xl font-bold text-mov">Temele mele</h1>

      {recomandari.length > 0 && (
        <section className="mt-6 rounded-3xl bg-mov p-5 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">🧠 Recomandat pentru tine azi</h2>
              <p className="text-white/85">Ales după exercițiile tale de până acum: ce ai greșit și ce e timpul să repeți.</p>
            </div>
            {toate && <Link href={toate} className="flex h-tinta items-center rounded-2xl bg-galben px-5 text-lg font-bold text-mov-inchis shadow">Sesiunea mea (10) ▶</Link>}
          </div>
          <div className="mt-4 grid gap-3">
            {recomandari.map((r) => (
              <Link key={r.subiect} href={linkSesiune({ clasa, subiecte: [r.subiect], nivel: r.nivelJoc, n: 10 }, { sursa: "recomandare" })}
                className="flex items-center gap-4 rounded-2xl bg-hartie p-4 text-cerneala shadow transition hover:-translate-y-0.5">
                <span className="text-4xl" aria-hidden>{r.icon}</span>
                <span className="flex-1">
                  <span className="block text-lg font-bold text-mov">{r.titlu}</span>
                  <span className="block text-sm text-gray-600">{r.motiv}</span>
                </span>
                <span className="rounded-full px-3 py-1 text-sm font-bold text-white" style={{ background: CULOARE_NIVEL[r.nivel] }}>{NIVEL_ELEV[r.nivel].nume}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <h2 className="mt-8 text-2xl font-bold text-mov">De la profesor</h2>
      <form action={deschideCod} className="mt-3 flex max-w-md gap-2">
        <input name="cod" placeholder="Codul de la profesor" maxLength={8} autoComplete="off"
          className="flex-1 rounded-2xl border-2 border-mov/30 bg-white p-3 text-center font-mono text-xl uppercase tracking-widest" />
        <button type="submit" className="rounded-2xl bg-mov px-5 font-bold text-white">Deschide</button>
      </form>
      <div className="mt-4 grid gap-3">
        {!teme.length && <p className="rounded-2xl bg-hartie p-6 text-center shadow">Nu ai nicio temă de la profesor acum. 🎉</p>}
        {teme.map((t, k) => {
          const i = t.incercari[0];
          const p = i ? Math.round((100 * i.corecte) / Math.max(1, i.total)) : null;
          const expirat = t.termen && t.termen < new Date();
          const antr = t.mecanica === "antrenament";
          const c = antr ? (t.config as unknown as ConfigTemaAntrenament) : null;
          return (
            <Link key={t.id} href={linkuri[k]} className="flex items-center gap-4 rounded-3xl bg-hartie p-5 shadow transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className="text-4xl" aria-hidden>{t.mecanica === "clasa1" ? "🚀" : t.test ? "📝" : antr ? "🎮" : "✏️"}</span>
              <span className="flex-1">
                <span className="block text-xl font-bold text-mov">{t.titlu}</span>
                <span className="block text-sm text-gray-600">
                  {t.nrItemi} exerciții{antr ? (c?.adaptiv ? " · nivelul se potrivește ție" : ` · ${NIVELURI_JOC.find((n) => n.id === c?.nivel)?.nume ?? ""}`) : ""}
                  {t.limitaMinute ? ` · ${t.limitaMinute} minute` : ""}
                  {t.termen ? ` · până pe ${t.termen.toLocaleDateString("ro-RO")}` : ""}{expirat ? " (termen trecut)" : ""}
                </span>
              </span>
              {p === null ? <span className="rounded-2xl bg-galben px-4 py-2 font-bold text-mov-inchis">Începe</span>
                : <span className="rounded-2xl bg-green-100 px-4 py-2 font-bold text-green-800">{i.corecte}/{i.total} {"⭐".repeat(i.stele)}</span>}
            </Link>
          );
        })}
      </div>
    </main>
  );
}
