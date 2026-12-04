"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { subiect } from "@/antrenament/registru";
import { capacitateSelectie, LUNGIMI } from "@/antrenament/sesiune";
import { NIVELURI_JOC, type NivelJoc, type Subiect } from "@/antrenament/tipuri";
import { salveaza } from "@/antrenament/stare-client";
import { seedNou } from "@/motor/rng";
import type { Clasa } from "@/motor/tipuri";

/**
 * Pornește direct o sesiune de antrenament dintr-un link (temă de la profesor, recomandare din „Temele mele”).
 * ?clasa=2&subiecte=op.tabla,op.impartire&nivel=mediu&n=10&tema=<id>&sursa=recomandare
 */
export default function Porneste() {
  const router = useRouter();
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const clasa = Number(q.get("clasa")) as Clasa;
    const nivel = (NIVELURI_JOC.some((x) => x.id === q.get("nivel")) ? q.get("nivel") : "usor") as NivelJoc;
    const subiecte = (q.get("subiecte") ?? "").split(",").map(subiect).filter((s): s is Subiect => Boolean(s && s.clase.includes(clasa)));
    if (![1, 2, 3, 4, 5].includes(clasa) || !subiecte.length) {
      router.replace("/elev/antrenament");
      return;
    }
    const cerut = Number(q.get("n"));
    const n = Math.max(1, Math.min((LUNGIMI as readonly number[]).includes(cerut) || (cerut >= 5 && cerut <= 100) ? cerut : 10, capacitateSelectie(subiecte, nivel, clasa)));
    const tema = q.get("tema") ?? undefined;
    const sursa = tema ? "tema" : q.get("sursa") === "recomandare" ? "recomandare" : "antrenament";
    salveaza({
      config: { clasa, nivel, subiecte: subiecte.map((s) => s.id), n, seed: seedNou(), ...(tema ? { temaId: tema } : {}), sursa },
      pozitie: 0, rezultate: [], stare: "in_curs", actualizat: Date.now(),
    }).then(() => router.replace("/elev/antrenament/joc"));
  }, [router]);
  return <main className="flex min-h-screen items-center justify-center text-xl text-mov">Pregătim exercițiile…</main>;
}
