import Link from "next/link";
import { db, dbConfigurata } from "@/lib/db";
import { cereRol } from "@/lib/auth";
import { filtruClaseProfesor } from "@/lib/teme";

export const dynamic = "force-dynamic";

const UNELTE = [
  { href: "/profesor", icon: "📝", titlu: "Generator de fișe", text: "Pe lecții, 4 niveluri; PDF pentru elev + PDF cu rezolvări și barem." },
  { href: "/profesor/calcul", icon: "🧮", titlu: "Generator de calcul", text: "5–200 de exerciții, PDF cu barem, Word, teme și teste online." },
  { href: "/invata/2", icon: "📖", titlu: "Lecții și teste (cl. a II-a)", text: "Teorie, „cum predăm”, test inițial, diagnostic și final, cu barem." },
  { href: "/elev/atelier", icon: "🧩", titlu: "Atelierul interactiv", text: "Model în bare, blocuri U/Z/S, axa numerelor, Finger Math — pe tablă." },
];

export default async function ClaseleMele() {
  if (!dbConfigurata) return <p className="p-8 text-center">Clasele și rapoartele funcționează când aplicația are conturi.</p>;
  const s = await cereRol("PROFESOR", "ADMIN_SCOALA");
  const sapt = new Date(Date.now() - 7 * 86400000);
  const clase = await db.clasa.findMany({
    where: filtruClaseProfesor(s),
    orderBy: [{ nivel: "asc" }, { nume: "asc" }],
    include: { elevi: { select: { elevId: true } }, _count: { select: { teme: true } } },
  });
  const stat = await Promise.all(clase.map(async (c) => {
    const ids = c.elevi.map((e) => e.elevId);
    const [total, corecte, activi] = await Promise.all([
      db.evenimentInvatare.count({ where: { elevId: { in: ids }, la: { gte: sapt } } }),
      db.evenimentInvatare.count({ where: { elevId: { in: ids }, la: { gte: sapt }, corect: true } }),
      db.evenimentInvatare.groupBy({ by: ["elevId"], where: { elevId: { in: ids }, la: { gte: sapt } } }),
    ]);
    return { total, procent: total ? Math.round((100 * corecte) / total) : null, activi: activi.length };
  }));

  return (
    <main className="mx-auto max-w-5xl p-4 sm:p-8">
      <h1 className="text-3xl font-bold text-mov">Clasele mele</h1>
      <p className="text-gray-600">Atribuiți teme și jocuri, creați conturi pentru părinți și vedeți rapoartele cu greșeli frecvente.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {!clase.length && <p className="rounded-2xl bg-white p-6 shadow sm:col-span-2">Nu aveți încă nicio clasă. Administratorul școlii creează clasele și vă atribuie (pagina Administrare).</p>}
        {clase.map((c, i) => (
          <div key={c.id} className="rounded-3xl bg-white p-5 shadow">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-2xl font-bold text-mov">{c.nume}</h2>
                <p className="text-sm text-gray-600">Clasa {["I", "a II-a", "a III-a", "a IV-a", "a V-a"][c.nivel - 1]} · {c.anScolar} · {c.elevi.length} elevi · {c._count.teme} teme</p>
              </div>
              <span className="rounded-2xl bg-mov-deschis px-3 py-1 text-center text-sm">
                <span className="block text-xs text-gray-500">7 zile</span>
                <b className="text-mov">{stat[i].procent === null ? "—" : `${stat[i].procent}%`}</b>
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600">{stat[i].total} exerciții rezolvate săptămâna aceasta, {stat[i].activi} din {c.elevi.length} elevi activi.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={`/profesor/clase/${c.id}`} className="rounded-xl bg-mov px-4 py-2 font-bold text-white">Elevi și teme</Link>
              <Link href={`/profesor/clase/${c.id}/raport`} className="rounded-xl bg-galben px-4 py-2 font-bold text-mov-inchis">📊 Raport AI</Link>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold text-mov">Instrumente</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {UNELTE.map((u) => (
          <Link key={u.href} href={u.href} className="flex gap-3 rounded-2xl bg-white p-4 shadow transition hover:-translate-y-0.5">
            <span className="text-3xl" aria-hidden>{u.icon}</span>
            <span><b className="text-mov">{u.titlu}</b><span className="block text-sm text-gray-600">{u.text}</span></span>
          </Link>
        ))}
      </div>
    </main>
  );
}
