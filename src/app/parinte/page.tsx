import Link from "next/link";
import { db, dbConfigurata } from "@/lib/db";
import { cereRol } from "@/lib/auth";
import { filtruTemeElev } from "@/lib/teme";
import { recomandariElev } from "@/lib/memorie-db";
import { subiect } from "@/antrenament/registru";
import { DOMENII } from "@/antrenament/tipuri";
import { NIVEL_ELEV } from "@/domeniu/niveluri";
import { nivelDinScor } from "@/servicii/memorie";
import { analizeaza, ATELIER_DOMENIU } from "@/servicii/interventii";

export const dynamic = "force-dynamic";

/** Sfaturi scurte pentru acasă, pe tipul de greșeală (pe înțelesul părintelui). */
const ACASA: Record<string, string> = {
  "fara-transport": "La adunări, cereți-i să spună cu voce tare: „10 unități fac o zece”. Folosiți bețișoare legate câte 10.",
  "fara-imprumut": "La scăderi, întrebați înainte de calcul: „Ai destule unități ca să iei?” Dacă nu, „spargem” o zece.",
  "operatie-gresita": "Înainte de calcul, să încercuiască semnul. La probleme, să deseneze întâi modelul în bare.",
  "ordin-inversat": "Citiți numerele în zeci și unități: 47 = 4 zeci și 7 unități. Ajută și numărarea pe degete (Finger Math).",
  "fapt-tabla": "5 minute pe zi de tabla înmulțirii, amestecat, nu pe rând. Uitați-vă la cât de repede răspunde, nu doar dacă e corect.",
  aproape: "Să facă proba la fiecare rezultat (adunare ↔ scădere, înmulțire ↔ împărțire).",
};

export default async function ParintePage({ searchParams }: { searchParams: Promise<{ copil?: string }> }) {
  if (!dbConfigurata) return <p className="p-8 text-center">Zona pentru părinți funcționează când aplicația are conturi.</p>;
  const s = await cereRol("PARINTE");
  const legaturi = await db.legaturaParinte.findMany({
    where: { parinteId: s.id },
    include: { elev: { select: { id: true, nume: true, prenume: true, puncteLogica: true, puncteViteza: true, inscrieri: { include: { clasa: { select: { nume: true } } } } } } },
  });
  if (!legaturi.length) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-3xl font-bold text-mov">Copiii mei</h1>
        <p className="mt-4 rounded-2xl bg-white p-6 shadow">Contul nu este încă legat de niciun copil. Cereți profesorului să vă adauge (din pagina clasei).</p>
      </main>
    );
  }
  const q = (await searchParams).copil;
  // RBAC pe date: părintele vede doar copiii legați de contul lui
  const copil = (legaturi.find((l) => l.elevId === q) ?? legaturi[0]).elev;
  const luna = new Date(Date.now() - 30 * 86400000);
  const sapt = new Date(Date.now() - 7 * 86400000);
  const [{ recomandari }, stapaniri, ev, teme] = await Promise.all([
    recomandariElev(copil.id, 3),
    db.stapanire.findMany({ where: { elevId: copil.id }, orderBy: { scor: "asc" } }),
    db.evenimentInvatare.findMany({ where: { elevId: copil.id, la: { gte: luna } }, orderBy: { la: "desc" } }),
    db.tema.findMany({
      where: filtruTemeElev(copil.id), orderBy: { creatLa: "desc" }, take: 10,
      include: { incercari: { where: { elevId: copil.id, terminat: { not: null } }, orderBy: { terminat: "desc" }, take: 1 } },
    }),
  ]);
  const r = analizeaza(ev);
  const evSapt = ev.filter((e) => e.la >= sapt);
  const zileActive = new Set(evSapt.map((e) => e.la.toISOString().slice(0, 10))).size;
  const procentSapt = evSapt.length ? Math.round((100 * evSapt.filter((e) => e.corect).length) / evSapt.length) : null;

  return (
    <main className="mx-auto max-w-5xl p-4 sm:p-8">
      <h1 className="text-3xl font-bold text-mov">Copiii mei</h1>
      {legaturi.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {legaturi.map((l) => (
            <Link key={l.elevId} href={`?copil=${l.elevId}`} className={`rounded-2xl px-4 py-2 font-bold shadow ${l.elevId === copil.id ? "bg-mov text-white" : "bg-white text-mov"}`}>{l.elev.prenume}</Link>
          ))}
        </div>
      )}

      <section className="mt-5 rounded-3xl bg-white p-5 shadow">
        <h2 className="text-2xl font-bold text-mov">{copil.prenume} {copil.nume}</h2>
        <p className="text-sm text-gray-600">{copil.inscrieri.map((i) => i.clasa.nume).join(", ")}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <Cifra t="Exerciții (7 zile)" v={String(evSapt.length)} />
          <Cifra t="Corect din prima" v={procentSapt === null ? "—" : `${procentSapt}%`} />
          <Cifra t="Zile active (7)" v={`${zileActive}/7`} />
          <Cifra t="Puncte" v={`🧠 ${copil.puncteLogica + copil.puncteViteza}`} />
        </div>
      </section>

      {recomandari.length > 0 && (
        <section className="mt-6 rounded-3xl bg-mov p-5 text-white shadow">
          <h2 className="text-xl font-bold">Ce să exersați acasă săptămâna aceasta</h2>
          <p className="text-sm text-white/85">Ales automat din exercițiile lui {copil.prenume}: noțiunile slabe și cele care trebuie repetate. Le găsește și în „Temele mele”.</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {recomandari.map((x) => {
              const dom = subiect(x.subiect)?.domeniu;
              const at = dom ? ATELIER_DOMENIU[dom] : undefined;
              return (
                <div key={x.subiect} className="rounded-2xl bg-hartie p-4 text-cerneala">
                  <div className="text-3xl">{x.icon}</div>
                  <div className="font-bold text-mov">{x.titlu}</div>
                  <div className="text-sm text-gray-600">{x.motiv}</div>
                  <div className="mt-1 text-xs font-bold text-mov">Nivel: {NIVEL_ELEV[x.nivel].nume}</div>
                  {at && <Link href={at.href} className="mt-2 inline-block rounded-xl bg-mov-deschis px-3 py-1 text-sm font-bold text-mov">🧩 Lucrați împreună: {at.nume}</Link>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {r.greseli.length > 0 && (
        <section className="mt-6 rounded-3xl bg-white p-5 shadow">
          <h2 className="text-xl font-bold text-mov">Unde greșește cel mai des</h2>
          <ul className="mt-2 space-y-3">
            {r.greseli.slice(0, 3).map((g) => (
              <li key={g.eroare} className="rounded-2xl bg-crem p-3">
                <b>{g.nume}</b> <span className="text-sm text-gray-600">({g.n} {g.n === 1 ? "dată" : "ori"} în ultima lună{g.exemple.length ? `; ex.: ${g.exemple.slice(0, 2).join(", ")}` : ""})</span>
                {ACASA[g.eroare] && <p className="mt-1 text-sm">💡 {ACASA[g.eroare]}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl bg-white p-5 shadow">
          <h2 className="text-xl font-bold text-mov">Progres pe noțiuni</h2>
          {!stapaniri.length && <p className="mt-2 text-gray-600">Încă nu a lucrat în aplicație.</p>}
          <div className="mt-3 space-y-2">
            {stapaniri.slice(0, 14).map((x) => {
              const sb = subiect(x.competenta);
              const niv = nivelDinScor(x.scor);
              return (
                <div key={x.competenta}>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="flex-1">{sb?.icon} {sb?.titlu ?? x.competenta}{sb ? <span className="text-gray-400"> · {DOMENII[sb.domeniu].nume}</span> : null}</span>
                    <span className="font-bold" style={{ color: niv === "campion" ? "#2e9e5b" : niv === "antrenament" ? "#2f6fd1" : "#e07a1f" }}>
                      {niv === "campion" ? "Stăpânit" : niv === "antrenament" ? "În progres" : "De exersat"}
                    </span>
                  </div>
                  <div className="mt-0.5 h-2 overflow-hidden rounded-full bg-gray-100"><div className="h-full rounded-full bg-mov" style={{ width: `${Math.round(x.scor)}%` }} /></div>
                </div>
              );
            })}
          </div>
        </section>
        <section className="rounded-3xl bg-white p-5 shadow">
          <h2 className="text-xl font-bold text-mov">Temele de la profesor</h2>
          <ul className="mt-2 divide-y">
            {!teme.length && <li className="py-2 text-gray-600">Nicio temă acum.</li>}
            {teme.map((t) => {
              const i = t.incercari[0];
              return (
                <li key={t.id} className="flex items-center gap-2 py-2 text-sm">
                  <span className="flex-1 font-semibold">{t.titlu}{t.termen ? <span className="font-normal text-gray-600"> · până pe {t.termen.toLocaleDateString("ro-RO")}</span> : null}</span>
                  {i ? <span className="rounded-full bg-green-100 px-2 py-0.5 font-bold text-green-800">{i.corecte}/{i.total}</span> : <span className="rounded-full bg-galben-deschis px-2 py-0.5 font-bold text-mov-inchis">de făcut</span>}
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <p className="mt-6 text-sm text-gray-600">Vreți să lucrați împreună? <Link href="/elev/atelier" className="font-semibold text-mov underline">Atelierul interactiv</Link> (blocuri, model în bare, axa numerelor, degete) și <Link href="/invata/2" className="font-semibold text-mov underline">lecțiile explicate</Link> sunt deschise și pentru părinți.</p>
    </main>
  );
}

function Cifra({ t, v }: { t: string; v: string }) {
  return (
    <div className="rounded-2xl bg-crem p-3 text-center">
      <div className="text-xs text-gray-600">{t}</div>
      <div className="text-2xl font-bold text-mov">{v}</div>
    </div>
  );
}
