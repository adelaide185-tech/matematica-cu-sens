import Link from "next/link";
import { notFound } from "next/navigation";
import { db, dbConfigurata } from "@/lib/db";
import { cereRol } from "@/lib/auth";
import { exercitiiTema, filtruTemeProfesor } from "@/lib/teme";
import { codifica } from "@/motor/calcul/config";
import { subiect } from "@/antrenament/registru";
import { NIVELURI_JOC } from "@/antrenament/tipuri";
import { NUME_EROARE } from "@/servicii/diagnoza";
import type { TipEroare } from "@/domeniu/progres";
import type { ConfigTemaAntrenament } from "@/lib/teme";

export const dynamic = "force-dynamic";

const durata = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}`;

export default async function RezultateTema({ params }: { params: Promise<{ id: string }> }) {
  if (!dbConfigurata) notFound();
  const s = await cereRol("PROFESOR", "ADMIN_SCOALA");
  const { id } = await params;
  const t = await db.tema.findFirst({
    where: { id, ...filtruTemeProfesor(s) },
    include: {
      clasa: { include: { elevi: { include: { elev: { select: { id: true, nume: true, prenume: true } } } } } },
      elev: { select: { id: true, nume: true, prenume: true } },
      incercari: { where: { terminat: { not: null } }, orderBy: { terminat: "desc" }, include: { raspunsuri: { select: { item: true, corect: true } } } },
    },
  });
  if (!t) notFound();
  if (t.mecanica === "antrenament") return <RezultateAntrenament tema={t} />;
  const elevi = (t.elev ? [t.elev] : t.clasa?.elevi.map((i) => i.elev) ?? []).sort((a, b) => a.nume.localeCompare(b.nume, "ro"));
  const ultima = new Map<string, (typeof t.incercari)[number]>();
  const nrIncercari = new Map<string, number>();
  for (const i of t.incercari) {
    if (!ultima.has(i.elevId)) ultima.set(i.elevId, i);
    nrIncercari.set(i.elevId, (nrIncercari.get(i.elevId) ?? 0) + 1);
  }
  // exercițiile cu cele mai multe greșeli (ultima încercare a fiecărui elev)
  const greseli = new Map<string, { text: string; gresit: number; total: number }>();
  for (const i of ultima.values())
    for (const r of i.raspunsuri) {
      const it = r.item as { id: string; text: string; inainte?: string | null; raspuns: string };
      const g = greseli.get(it.id) ?? { text: `${it.text} ${it.inainte ?? ""} ${it.raspuns}`, gresit: 0, total: 0 };
      g.total++;
      if (!r.corect) g.gresit++;
      greseli.set(it.id, g);
    }
  const grele = [...greseli.values()].filter((g) => g.gresit).sort((a, b) => b.gresit - a.gresit).slice(0, 8);
  const cfg = exercitiiTema(t, "").cfg;

  return (
    <main className="mx-auto max-w-5xl p-4 sm:p-8">
      <Link href="/profesor/teme" className="text-sm font-semibold text-mov">← Toate temele</Link>
      <h1 className="mt-2 text-3xl font-bold text-mov">{t.titlu}</h1>
      <p className="text-gray-600">
        {t.test ? "Test" : "Temă"} · cod <b className="font-mono tracking-widest">{t.cod}</b> · {t.nrItemi} exerciții
        {t.limitaMinute ? ` · ${t.limitaMinute} minute` : ""}{t.seed === null ? " · exerciții diferite pentru fiecare elev" : ""}
      </p>
      {t.seed !== null && (
        <p className="mt-1 text-sm"><a className="font-semibold text-mov underline" target="_blank" href={`/fisa/calcul?c=${codifica(cfg)}&mod=fisa%2Bbarem`}>Vezi fișa și baremul</a></p>
      )}

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-mov-deschis text-sm text-mov">
            <tr><th className="p-3">Elev</th><th className="p-3">Corecte</th><th className="p-3">Procent</th><th className="p-3">Timp</th><th className="p-3">Trimis</th><th className="p-3">Încercări</th></tr>
          </thead>
          <tbody>
            {elevi.map((e) => {
              const i = ultima.get(e.id);
              const p = i ? Math.round((100 * i.corecte) / Math.max(1, i.total)) : null;
              return (
                <tr key={e.id} className="border-t">
                  <td className="p-3 font-semibold">{e.nume} {e.prenume}</td>
                  <td className="p-3">{i ? `${i.corecte}/${i.total}` : "—"}</td>
                  <td className="p-3">{p === null ? <span className="text-gray-400">netrimis</span> : <span className={p >= 90 ? "font-bold text-green-700" : p >= 50 ? "text-amber-700" : "font-bold text-red-700"}>{p}%</span>}</td>
                  <td className="p-3">{i?.terminat ? durata(i.terminat.getTime() - i.inceput.getTime()) : "—"}</td>
                  <td className="p-3 text-sm">{i?.terminat?.toLocaleString("ro-RO", { dateStyle: "short", timeStyle: "short" }) ?? "—"}</td>
                  <td className="p-3">{nrIncercari.get(e.id) ?? 0}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {grele.length > 0 && (
        <section className="mt-6 rounded-2xl bg-white p-4 shadow">
          <h2 className="font-bold text-mov">Exercițiile cu cele mai multe greșeli</h2>
          <ul className="mt-2 grid gap-1 text-sm">
            {grele.map((g) => <li key={g.text}><span className="font-mono">{g.text}</span> — greșit de {g.gresit} din {g.total}</li>)}
          </ul>
        </section>
      )}
    </main>
  );
}

type TemaCuElevi = {
  id: string; titlu: string; cod: string; nrItemi: number; config: unknown; clasaId: string | null;
  elev: { id: string; nume: string; prenume: string } | null;
  clasa: { elevi: { elev: { id: string; nume: string; prenume: string } }[] } | null;
  incercari: { elevId: string; corecte: number; total: number; stele: number; terminat: Date | null; inceput: Date }[];
};

/** Rezultatele unei teme de tip joc/antrenament: pe elev + greșelile frecvente din temă. */
async function RezultateAntrenament({ tema: t }: { tema: TemaCuElevi }) {
  const c = t.config as ConfigTemaAntrenament;
  const elevi = (t.elev ? [t.elev] : t.clasa?.elevi.map((i) => i.elev) ?? []).sort((a, b) => a.nume.localeCompare(b.nume, "ro"));
  const ultima = new Map<string, TemaCuElevi["incercari"][number]>();
  for (const i of t.incercari) if (!ultima.has(i.elevId)) ultima.set(i.elevId, i);
  const ev = await db.evenimentInvatare.findMany({ where: { temaId: t.id, corect: false, eroare: { not: null } }, select: { eroare: true, fapt: true, raspunsDat: true, elevId: true } });
  const pe = new Map<string, { n: number; elevi: Set<string>; ex: Set<string> }>();
  for (const e of ev) {
    if (e.eroare === "necunoscut") continue;
    const g = pe.get(e.eroare!) ?? { n: 0, elevi: new Set(), ex: new Set() };
    g.n++; g.elevi.add(e.elevId);
    if (e.fapt && e.raspunsDat) g.ex.add(`${e.fapt.replace("x", " × ").replace("+", " + ").replace("-", " − ").replace(":", " : ")} → ${e.raspunsDat}`);
    pe.set(e.eroare!, g);
  }
  return (
    <main className="mx-auto max-w-5xl p-4 sm:p-8">
      <Link href="/profesor/teme" className="text-sm font-semibold text-mov">← Toate temele</Link>
      <h1 className="mt-2 text-3xl font-bold text-mov">🎮 {t.titlu}</h1>
      <p className="text-gray-600">
        Joc/antrenament · cod <b className="font-mono tracking-widest">{t.cod}</b> · {t.nrItemi} exerciții ·{" "}
        {c.adaptiv ? "nivel adaptat fiecărui elev" : NIVELURI_JOC.find((n) => n.id === c.nivel)?.nume} ·{" "}
        {c.subiecte.map((id) => subiect(id)?.titlu ?? id).join(", ")}
      </p>
      {t.clasaId && <p className="mt-1 text-sm"><Link className="font-semibold text-mov underline" href={`/profesor/clase/${t.clasaId}/raport`}>Raportul clasei (greșeli frecvente și intervenții) →</Link></p>}
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-mov-deschis text-sm text-mov">
            <tr><th className="p-3">Elev</th><th className="p-3">Din prima</th><th className="p-3">Stele</th><th className="p-3">Timp</th><th className="p-3">Terminat</th></tr>
          </thead>
          <tbody>
            {elevi.map((e) => {
              const i = ultima.get(e.id);
              const p = i ? Math.round((100 * i.corecte) / Math.max(1, i.total)) : null;
              return (
                <tr key={e.id} className="border-t">
                  <td className="p-3 font-semibold">{e.nume} {e.prenume}</td>
                  <td className="p-3">{p === null ? <span className="text-gray-400">neînceput</span> : <span className={p >= 90 ? "font-bold text-green-700" : p >= 50 ? "text-amber-700" : "font-bold text-red-700"}>{i!.corecte}/{i!.total} ({p}%)</span>}</td>
                  <td className="p-3">{i ? "⭐".repeat(i.stele) || "—" : "—"}</td>
                  <td className="p-3">{i?.terminat ? durata(i.terminat.getTime() - i.inceput.getTime()) : "—"}</td>
                  <td className="p-3 text-sm">{i?.terminat?.toLocaleString("ro-RO", { dateStyle: "short", timeStyle: "short" }) ?? "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pe.size > 0 && (
        <section className="mt-6 rounded-2xl bg-white p-4 shadow">
          <h2 className="font-bold text-mov">Greșeli frecvente în această temă</h2>
          <ul className="mt-2 grid gap-2 text-sm">
            {[...pe.entries()].sort((a, b) => b[1].n - a[1].n).map(([k, g]) => (
              <li key={k}><b>{NUME_EROARE[k as TipEroare] ?? k}</b> — {g.n} {g.n === 1 ? "greșeală" : "greșeli"}, {g.elevi.size} {g.elevi.size === 1 ? "elev" : "elevi"}{g.ex.size ? <span className="text-gray-600"> · ex.: <span className="font-mono">{[...g.ex].slice(0, 3).join("; ")}</span></span> : null}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
