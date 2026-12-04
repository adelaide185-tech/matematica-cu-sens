import "server-only";
import { db } from "./db";
import { subiect, subiecteClasa } from "@/antrenament/registru";
import type { NivelJoc } from "@/antrenament/tipuri";
import { nivelJoc } from "@/domeniu/niveluri";
import { nivelDinScor, recomanda, SCOR_INITIAL, type Recomandare } from "@/servicii/memorie";
import type { Clasa } from "@/motor/tipuri";

const ZILE_ERORI = 21;

/** Nivelul clasei elevului (din înscriere); implicit clasa a II-a. */
export async function nivelClasaElev(elevId: string): Promise<Clasa> {
  const i = await db.inscriere.findFirst({ where: { elevId }, include: { clasa: { select: { nivel: true } } }, orderBy: { clasa: { anScolar: "desc" } } });
  const n = i?.clasa.nivel;
  return (n && n >= 1 && n <= 5 ? n : 2) as Clasa;
}

/** Greșelile recente pe noțiune (pentru prioritizare). */
export async function eroriRecente(elevId: string): Promise<Record<string, number>> {
  const dela = new Date(Date.now() - ZILE_ERORI * 86400000);
  const g = await db.evenimentInvatare.groupBy({ by: ["subiect"], where: { elevId, corect: false, la: { gte: dela } }, _count: { _all: true } });
  return Object.fromEntries(g.map((x) => [x.subiect, x._count._all]));
}

export interface RecomandareElev extends Recomandare {
  titlu: string;
  icon: string;
  nivelJoc: NivelJoc;
}

/** „Temele mele” generate de AI Memory Engine pentru un elev. */
export async function recomandariElev(elevId: string, cate = 3): Promise<{ clasa: Clasa; recomandari: RecomandareElev[] }> {
  const [clasa, stapaniri, erori] = await Promise.all([
    nivelClasaElev(elevId),
    db.stapanire.findMany({ where: { elevId } }),
    eroriRecente(elevId),
  ]);
  const ids = subiecteClasa(clasa).map((s) => s.id);
  const r = recomanda(stapaniri, new Date(), cate, erori, ids);
  return {
    clasa,
    recomandari: r.map((x) => {
      const s = subiect(x.subiect);
      return { ...x, titlu: s?.titlu ?? x.subiect, icon: s?.icon ?? "🎯", nivelJoc: nivelJoc(x.nivel) };
    }),
  };
}

/** Nivelul adaptat unui elev pe un set de noțiuni (media stăpânirii; noțiunile nelucrate = scor inițial). */
export async function nivelAdaptat(elevId: string, subiecte: string[]): Promise<NivelJoc> {
  const st = await db.stapanire.findMany({ where: { elevId, competenta: { in: subiecte } } });
  const scoruri = subiecte.map((id) => st.find((s) => s.competenta === id)?.scor ?? SCOR_INITIAL);
  const medie = scoruri.reduce((a, b) => a + b, 0) / Math.max(1, scoruri.length);
  return nivelJoc(nivelDinScor(medie));
}
