"use client";

import { useActionState, useMemo, useState, useTransition } from "react";
import { FormActiune } from "@/componente/FormActiune";
import { Buton, Camp, Mesaj } from "@/componente/ui";
import { creeazaContParinte, creeazaTemaAntrenament, rezumatAI, type StareActiune } from "@/lib/actiuni-clasa";
import { DOMENII, NIVELURI_JOC, type Domeniu, type NivelJoc } from "@/antrenament/tipuri";

export interface SubiectSimplu { id: string; titlu: string; icon: string; domeniu: Domeniu }

/** Atribuirea unei teme de tip joc / antrenament pe noțiuni, către toată clasa sau un elev. */
export function FormTema({ clasaId, nivelClasa, subiecte, elevi, preselectate = [] }: {
  clasaId: string; nivelClasa: number; subiecte: SubiectSimplu[]; elevi: { id: string; nume: string }[]; preselectate?: string[];
}) {
  const [alese, setAlese] = useState<string[]>(preselectate.filter((id) => subiecte.some((s) => s.id === id)));
  const [nivel, setNivel] = useState<NivelJoc>("usor");
  const [adaptiv, setAdaptiv] = useState(true);
  const [n, setN] = useState(10);
  const [tinta, setTinta] = useState(`clasa:${clasaId}`);
  const [titlu, setTitlu] = useState("");
  const [termen, setTermen] = useState("");
  const [st, setSt] = useState<StareActiune>({});
  const [pending, start] = useTransition();
  const peDomenii = useMemo(() => (Object.keys(DOMENII) as Domeniu[]).map((d) => ({ d, l: subiecte.filter((s) => s.domeniu === d) })).filter((x) => x.l.length), [subiecte]);
  const comuta = (id: string) => setAlese((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
  const trimite = () => start(async () => {
    const r = await creeazaTemaAntrenament({ titlu, tinta, clasa: nivelClasa, subiecte: alese, nivel, n, adaptiv, termen: termen || null });
    setSt(r);
    if (r.ok) { setAlese([]); setTitlu(""); }
  });
  return (
    <div>
      <Mesaj eroare={st.eroare} ok={st.ok ? `${st.ok} Cod: ${st.cod}` : undefined} />
      <p className="mb-2 text-sm font-semibold text-gray-700">1. Noțiunile ({alese.length} alese)</p>
      <div className="max-h-72 space-y-3 overflow-y-auto rounded-xl bg-crem p-3">
        {peDomenii.map(({ d, l }) => (
          <div key={d}>
            <div className="text-xs font-bold uppercase text-gray-500">{DOMENII[d].icon} {DOMENII[d].nume}</div>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {l.map((s) => (
                <button key={s.id} type="button" onClick={() => comuta(s.id)}
                  className={`rounded-full px-3 py-1 text-sm ${alese.includes(s.id) ? "bg-mov text-white" : "bg-white text-mov-inchis ring-1 ring-mov/20"}`}>
                  {s.icon} {s.titlu}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mb-2 mt-4 text-sm font-semibold text-gray-700">2. Nivelul</p>
      <label className="mb-2 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={adaptiv} onChange={(e) => setAdaptiv(e.target.checked)} className="h-5 w-5" />
        <span><b>Adaptiv</b>: fiecare elev primește nivelul potrivit lui (după greșelile anterioare)</span>
      </label>
      {!adaptiv && (
        <div className="grid grid-cols-3 gap-2">
          {NIVELURI_JOC.map((x) => (
            <button key={x.id} type="button" onClick={() => setNivel(x.id)} className={`rounded-xl p-2 text-sm font-bold ${nivel === x.id ? "text-white" : "bg-white"}`} style={nivel === x.id ? { background: x.culoare } : { color: x.culoare }}>{x.nume}</button>
          ))}
        </div>
      )}
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <label className="block text-sm"><span className="font-semibold text-gray-700">3. Câte exerciții</span>
          <select value={n} onChange={(e) => setN(Number(e.target.value))} className="mt-1 w-full rounded-xl border-2 border-mov/20 p-2">
            {[5, 10, 15, 20, 30, 50].map((x) => <option key={x} value={x}>{x}</option>)}
          </select>
        </label>
        <label className="block text-sm"><span className="font-semibold text-gray-700">4. Pentru</span>
          <select value={tinta} onChange={(e) => setTinta(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-mov/20 p-2">
            <option value={`clasa:${clasaId}`}>Toată clasa</option>
            {elevi.map((e) => <option key={e.id} value={`elev:${e.id}`}>{e.nume}</option>)}
          </select>
        </label>
        <label className="block text-sm"><span className="font-semibold text-gray-700">Titlu (opțional)</span>
          <input value={titlu} onChange={(e) => setTitlu(e.target.value)} maxLength={120} className="mt-1 w-full rounded-xl border-2 border-mov/20 p-2" placeholder="ex.: Tabla cu 6, 7, 8" />
        </label>
        <label className="block text-sm"><span className="font-semibold text-gray-700">Termen (opțional)</span>
          <input type="date" value={termen} onChange={(e) => setTermen(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-mov/20 p-2" />
        </label>
      </div>
      <button type="button" onClick={trimite} disabled={pending || !alese.length} className="mt-4 w-full rounded-xl bg-mov px-4 py-3 text-lg font-bold text-white disabled:opacity-40">
        {pending ? "Se trimite…" : "Trimite tema 🎮"}
      </button>
    </div>
  );
}

/** Cont de părinte pentru un elev (sau adăugarea copilului într-un cont existent). */
export function FormParinte({ elevId }: { elevId: string }) {
  const [st, act, pending] = useActionState(creeazaContParinte, {} as StareActiune);
  const [deschis, setDeschis] = useState(false);
  if (!deschis && !st.cont) return <button type="button" onClick={() => setDeschis(true)} className="rounded-lg bg-mov-deschis px-3 py-1 text-sm font-semibold text-mov">+ părinte</button>;
  return (
    <div className="mt-2 rounded-xl bg-crem p-3">
      {st.cont ? (
        <div className="text-sm">
          <Mesaj ok={st.ok} />
          {st.cont.parola && (
            <div className="rounded-xl bg-white p-3 font-mono">
              <div>Copil: {st.cont.copil}</div>
              <div>Email: {st.cont.email}</div>
              <div>Parolă temporară: <b>{st.cont.parola}</b></div>
              <p className="mt-1 font-sans text-xs text-gray-600">Notează parola acum — nu mai apare. La prima intrare, părintele își alege parola.</p>
            </div>
          )}
        </div>
      ) : (
        <FormActiune actiune={act}>
          <Mesaj eroare={st.eroare} />
          <input type="hidden" name="elevId" value={elevId} />
          <Camp label="Email părinte" name="email" type="email" required />
          <div className="grid grid-cols-2 gap-2">
            <Camp label="Prenume" name="prenume" />
            <Camp label="Nume" name="nume" />
          </div>
          <p className="mb-2 text-xs text-gray-600">Dacă părintele are deja cont (alt copil), ajunge emailul.</p>
          <Buton pending={pending}>Creează / leagă contul</Buton>
        </FormActiune>
      )}
    </div>
  );
}

export function RezumatAI({ clasaId, zile, initial }: { clasaId: string; zile: number; initial: string }) {
  const [t, setT] = useState<{ text: string; ai: boolean }>({ text: initial, ai: false });
  const [cerut, setCerut] = useState(false);
  const [pending, start] = useTransition();
  return (
    <div>
      <p className="whitespace-pre-line text-lg leading-relaxed">{t.text}</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" disabled={pending} onClick={() => start(async () => { setT(await rezumatAI(clasaId, zile)); setCerut(true); })}
          className="rounded-xl bg-mov px-4 py-2 font-bold text-white disabled:opacity-50">{pending ? "Analizez…" : "✨ Analiză AI și plan de intervenție"}</button>
        {cerut && !t.ai && <span className="text-xs text-gray-500">Modelul AI nu e configurat pe server (ANTHROPIC_API_KEY): analiza de mai jos e făcută din reguli.</span>}
        {t.ai && <span className="text-xs text-gray-500">Text generat de AI din cifrele de mai jos (fără numele elevilor). Verificați-l înainte de a-l folosi.</span>}
      </div>
    </div>
  );
}
