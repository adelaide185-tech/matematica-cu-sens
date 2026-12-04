import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CURRICULUM_CLASA_2, lectiiClasa2 } from "@/continut";
import { teorie } from "@/continut/clasa-2/teorie";
import { exercitiiLectie, exersamImplicit } from "@/servicii/generare";
import { T } from "@/componente/invata/Text";
import { Desen } from "@/componente/invata/Desen";
import { Exersam } from "@/componente/invata/Exersam";

export function generateStaticParams() {
  return lectiiClasa2().map((l) => ({ clasa: "2", lectie: l.id }));
}

function gaseste(id: string) {
  const lectii = lectiiClasa2();
  const k = lectii.findIndex((l) => l.id === id);
  if (k < 0) return null;
  const l = lectii[k];
  const capitol = CURRICULUM_CLASA_2.capitole.find((c) => c.id === l.capitol)!;
  return { l, capitol, anterioara: lectii[k - 1], urmatoarea: lectii[k + 1], t: teorie(id) };
}

export async function generateMetadata({ params }: { params: Promise<{ clasa: string; lectie: string }> }): Promise<Metadata> {
  const { lectie } = await params;
  const g = gaseste(lectie);
  return { title: g ? `${g.l.titlu} · Clasa a II-a · Matematică cu Sens` : "Lecție" };
}

const CUPRINS = [
  ["ce-vei-invata", "Ce vei învăța"],
  ["descopera", "Hai să descoperim"],
  ["teorie", "Teorie pas cu pas"],
  ["exemple", "Exemple rezolvate"],
  ["exersam", "Să exersăm"],
  ["de-retinut", "De reținut"],
  ["greseli", "Greșeli frecvente"],
  ["joc", "Joc acasă"],
  ["profesori", "Pentru profesori și părinți"],
] as const;

export default async function PaginaLectie({ params }: { params: Promise<{ clasa: string; lectie: string }> }) {
  const { clasa, lectie } = await params;
  if (clasa !== "2") notFound();
  const g = gaseste(lectie);
  if (!g || !g.t) notFound();
  const { l, capitol, anterioara, urmatoarea, t } = g;
  const exercitii = exercitiiLectie(l.id, t.exersam ?? exersamImplicit(l.subiecte));
  const linkAntrenament = `/elev/antrenament?clasa=2&subiecte=${l.subiecte.join(",")}&nivel=usor&n=10`;
  const titluri = new Map(lectiiClasa2().map((x) => [x.id, x.titlu]));

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16 print:max-w-none">
      <nav className="py-4 text-sm text-gray-600 print:hidden" aria-label="Navigare">
        <Link href="/invata/2" className="text-mov hover:underline">Clasa a II-a</Link> › <Link href="/invata/2#lectii" className="text-mov hover:underline">Cap. {capitol.numar}</Link> › {l.titlu}
      </nav>

      <header className="rounded-3xl p-6 text-white shadow-lg" style={{ background: capitol.culoare }}>
        <div className="text-sm font-semibold opacity-90">{capitol.icon} Cap. {capitol.numar} · {capitol.titlu}</div>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{l.titlu}</h1>
        <p className="mt-2 text-lg opacity-95"><T s={t.rezumat} /></p>
        {l.nivel2 && <p className="mt-2 inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">Nivel 2 · peste programa obligatorie</p>}
        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          <Link href={linkAntrenament} className="rounded-2xl bg-white px-4 py-2 font-bold" style={{ color: capitol.culoare }}>Exersează pe ecran ▶</Link>
          <Link href={`/fisa?clasa=2&lectie=${l.id}&nivel=consolidare`} className="rounded-2xl bg-white/20 px-4 py-2 font-bold hover:bg-white/30">Fișă de lucru (profesor)</Link>
        </div>
      </header>

      <nav className="mt-6 rounded-2xl bg-hartie p-4 shadow-sm print:hidden" aria-label="Cuprins">
        <b className="text-mov">Cuprins</b>
        <ol className="mt-2 grid list-decimal gap-x-6 gap-y-1 pl-6 text-sm sm:grid-cols-3">
          {CUPRINS.map(([id, nume]) => <li key={id}><a href={`#${id}`} className="text-mov-inchis hover:underline">{nume}</a></li>)}
        </ol>
      </nav>

      <Sectiune id="ce-vei-invata" titlu="🎯 Ce vei învăța">
        <ul className="list-disc space-y-1 pl-6">{t.obiective.map((o, i) => <li key={i}><T s={o} /></li>)}</ul>
        {t.recapituleaza && (
          <div className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-mov/10">
            <b>Lecțiile recapitulate:</b>
            <ul className="mt-1 list-disc pl-6">
              {t.recapituleaza.map((r) => <li key={r}><Link href={`/invata/2/lectii/${r}`} className="text-mov underline">{titluri.get(r)}</Link></li>)}
            </ul>
          </div>
        )}
      </Sectiune>

      <Sectiune id="descopera" titlu="🔍 Hai să descoperim împreună">
        {t.descopera.text.map((p, i) => <p key={i} className="mb-2"><T s={p} /></p>)}
        {t.descopera.vizual && <Desen v={t.descopera.vizual} />}
      </Sectiune>

      <Sectiune id="teorie" titlu="📖 Teorie pas cu pas">
        {t.sectiuni.map((s, i) => (
          <article key={i} className="mb-6 break-inside-avoid">
            <h3 className="mb-2 text-xl font-bold text-mov-inchis">{s.titlu}</h3>
            {s.text.map((p, k) => <p key={k} className="mb-2"><T s={p} /></p>)}
            {s.pasi && (
              <ol className="my-3 space-y-2">
                {s.pasi.map((p, k) => (
                  <li key={k} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mov text-sm font-bold text-white">{k + 1}</span>
                    <span><T s={p} /></span>
                  </li>
                ))}
              </ol>
            )}
            {s.vizual && <Desen v={s.vizual} />}
            {s.regula && (
              <div className="mt-3 rounded-2xl border-l-8 border-galben bg-galben-deschis p-4">
                <b>⭐ Regula de aur:</b> <T s={s.regula} />
              </div>
            )}
          </article>
        ))}
      </Sectiune>

      <Sectiune id="exemple" titlu="✅ Exemple rezolvate">
        <div className="space-y-4">
          {t.exemple.map((e, i) => (
            <div key={i} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-mov/10 break-inside-avoid">
              <p className="font-bold">Exemplul {i + 1}. <T s={e.enunt} /></p>
              {e.vizual && <Desen v={e.vizual} />}
              <ol className="mt-2 list-decimal space-y-1 pl-6 text-gray-800">{e.pasi.map((p, k) => <li key={k}><T s={p} /></li>)}</ol>
              <p className="mt-2 font-bold text-verde">✔ Răspuns: <T s={e.raspuns} /></p>
            </div>
          ))}
        </div>
      </Sectiune>

      <Sectiune id="exersam" titlu="✏️ Să exersăm">
        <p className="mb-3 text-gray-700">Rezolvă pe caiet, apoi verifică răspunsul. Exercițiile cu ★ sunt pentru campioni.</p>
        <Exersam itemi={exercitii} />
        <div className="mt-4 text-center print:hidden">
          <Link href={linkAntrenament} className="inline-block rounded-2xl bg-mov px-6 py-3 text-lg font-bold text-white shadow">Mai multe exerciții pe ecran ▶</Link>
        </div>
      </Sectiune>

      <Sectiune id="de-retinut" titlu="📌 De reținut">
        <div className="rounded-2xl bg-mov-deschis/40 p-5">
          <ul className="list-disc space-y-1 pl-6 font-semibold">{t.deRetinut.map((d, i) => <li key={i}><T s={d} /></li>)}</ul>
        </div>
      </Sectiune>

      <Sectiune id="greseli" titlu="⚠️ Greșeli frecvente">
        <div className="space-y-3">
          {t.greseli.map((g, i) => (
            <div key={i} className="rounded-2xl bg-white p-4 ring-1 ring-red-200">
              <p><b className="text-red-600">Greșeala:</b> <T s={g.greseala} /></p>
              <p className="mt-1"><b className="text-verde">Cum o evităm:</b> <T s={g.sfat} /></p>
            </div>
          ))}
        </div>
      </Sectiune>

      <Sectiune id="joc" titlu="🎲 Joc acasă">
        <div className="grid gap-4 sm:grid-cols-2">
          {t.jocAcasa.map((j, i) => (
            <div key={i} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-mov/10">
              <b className="text-mov-inchis">{j.titlu}</b>
              <p className="mt-1 text-sm text-gray-600">Materiale: {j.materiale}</p>
              <p className="mt-2"><T s={j.cum} /></p>
            </div>
          ))}
        </div>
      </Sectiune>

      <Sectiune id="profesori" titlu="👩‍🏫 Pentru profesori și părinți: cum predăm">
        <div className="rounded-3xl border-2 border-dashed border-mov/30 bg-white p-5">
          <Lista titlu="Cum predăm (metoda Mate cu Sens)" itemi={t.profesori.cumPredam} />
          <Lista titlu="Întrebări pentru copii" itemi={t.profesori.intrebari} />
          <Lista titlu="Cum verificăm că au înțeles" itemi={t.profesori.verificare} />
          <Lista titlu="Diferențiere" itemi={t.profesori.diferentiere} />
          <Lista titlu="Materiale" itemi={t.profesori.materiale} />
        </div>
      </Sectiune>

      <nav className="mt-10 grid gap-3 sm:grid-cols-2 print:hidden" aria-label="Lecția anterioară și următoarea">
        {anterioara ? <Link href={`/invata/2/lectii/${anterioara.id}`} className="rounded-2xl bg-hartie p-4 shadow hover:shadow-md">← <span className="text-sm text-gray-600">Lecția anterioară</span><br /><b className="text-mov">{anterioara.titlu}</b></Link> : <span />}
        {urmatoarea && <Link href={`/invata/2/lectii/${urmatoarea.id}`} className="rounded-2xl bg-hartie p-4 text-right shadow hover:shadow-md"><span className="text-sm text-gray-600">Lecția următoare</span> →<br /><b className="text-mov">{urmatoarea.titlu}</b></Link>}
      </nav>
    </main>
  );
}

function Sectiune({ id, titlu, children }: { id: string; titlu: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-8 scroll-mt-4">
      <h2 className="mb-3 text-2xl font-bold text-mov">{titlu}</h2>
      <div className="text-lg leading-relaxed">{children}</div>
    </section>
  );
}

function Lista({ titlu, itemi }: { titlu: string; itemi: string[] }) {
  return (
    <div className="mb-4 last:mb-0">
      <h3 className="font-bold text-mov-inchis">{titlu}</h3>
      <ul className="mt-1 list-disc space-y-1 pl-6 text-base">{itemi.map((x, i) => <li key={i}><T s={x} /></li>)}</ul>
    </div>
  );
}
